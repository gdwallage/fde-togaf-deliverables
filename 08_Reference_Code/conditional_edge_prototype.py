"""
Conditional-Edge Translation Prototype
Frontier Deployment Engine — Core Application (FDE-F-LLD-02 §3.2)

Demonstrates the "decide-in-Activity, branch-in-Workflow" pattern required
because Temporal Workflow code must remain fully deterministic (no direct
LLM calls, no non-deterministic branching inside the Workflow function).

Scenario: a Compliance Checker agent evaluates a document. If it fails,
route to a Human Escalation step. If it passes, proceed directly to
Finalise. The LLM makes the judgement; the Workflow only branches on
the plain value that judgement returns.
"""

from temporalio import activity, workflow
from dataclasses import dataclass
from enum import Enum
from datetime import timedelta


class ComplianceVerdict(str, Enum):
    """Plain, serialisable value — this is what crosses the
    Activity -> Workflow boundary. Never the raw LLM response object,
    never a live model handle, just a value simple enough that
    Temporal can safely replay it deterministically."""
    PASS = "PASS"
    FAIL = "FAIL"


@dataclass
class ComplianceCheckInput:
    document_text: str


@dataclass
class ComplianceCheckResult:
    verdict: ComplianceVerdict
    reasoning: str  # kept for the Deliberation UI / audit trail, not used for branching


# ---------------------------------------------------------------------------
# ACTIVITY LAYER — non-deterministic work happens here.
# This is where the actual LLM call lives. Activities are allowed to fail,
# retry, time out, and call external systems (via LiteLLM -> vLLM, per the
# locked model-serving stack). None of that is safe inside a Workflow function.
# ---------------------------------------------------------------------------

@activity.defn
async def compliance_checker_activity(input: ComplianceCheckInput) -> ComplianceCheckResult:
    """
    Calls the Compliance Checker persona's model (via LiteLLM -> vLLM,
    per FDE-E-SBB-25/29) and returns a PLAIN ENUM VALUE, not the raw
    LLM output object.

    NOTE ON WHERE THE REAL DIFFICULTY LIVES (per the LLD's own honest flag):
    the LLM's raw response is free text ("this document appears to violate
    clause 4.2..."). Converting that into a deterministic PASS/FAIL value
    requires either (a) a structured-output/function-calling constraint on
    the model call itself, or (b) a second, smaller parsing step. Option (a)
    is preferred — ask the model to return JSON matching a fixed schema —
    but this is NOT free: it depends on the chosen model's reliability at
    following structured output instructions, which has not yet been
    validated against the actual model checkpoint (still pending legal
    review, per the standing Risk Register item). This prototype assumes
    structured output works; that assumption itself needs testing once a
    real model is selected, not before.
    """
    # --- Placeholder for the real LiteLLM call ---
    # response = await litellm_client.chat.completions.create(
    #     model="hosted_vllm/compliance-checker",
    #     messages=[{"role": "user", "content": input.document_text}],
    #     response_format={"type": "json_schema", "schema": ComplianceCheckResult.__annotations__},
    # )
    # For this prototype, simulate a result:
    reasoning = "Simulated: document text length suggests standard review."
    verdict = ComplianceVerdict.PASS if len(input.document_text) < 5000 else ComplianceVerdict.FAIL

    return ComplianceCheckResult(verdict=verdict, reasoning=reasoning)


@activity.defn
async def human_escalation_activity(reasoning: str) -> None:
    """
    Corresponds to a HumanApproval node (FDE-F-LLD-02 §3.1). In the real
    Core Application this triggers LangGraph's interrupt() + a Temporal
    Signal, pausing durably at zero compute cost until the operator acts.
    Simplified here to isolate the conditional-branching pattern itself.
    """
    activity.logger.info(f"Escalated to human review. Reasoning: {reasoning}")


@activity.defn
async def finalise_activity(reasoning: str) -> None:
    activity.logger.info(f"Finalised without escalation. Reasoning: {reasoning}")


# ---------------------------------------------------------------------------
# WORKFLOW LAYER — deterministic orchestration only.
# No LLM calls here. No randomness. The ONLY thing this function does with
# the compliance verdict is branch on it — the decision itself already
# happened inside the Activity above.
# ---------------------------------------------------------------------------

@workflow.defn
class ComplianceWorkflow:
    @workflow.run
    async def run(self, document_text: str) -> str:
        result: ComplianceCheckResult = await workflow.execute_activity(
            compliance_checker_activity,
            ComplianceCheckInput(document_text=document_text),
            start_to_close_timeout=timedelta(seconds=30),
        )

        # THIS is the conditional edge from the Workflow Designer canvas,
        # translated into real code. The Workflow branches on a plain
        # ComplianceVerdict value — it never re-evaluates or re-calls
        # the model itself. That would reintroduce non-determinism.
        if result.verdict == ComplianceVerdict.FAIL:
            await workflow.execute_activity(
                human_escalation_activity,
                result.reasoning,
                start_to_close_timeout=timedelta(seconds=10),
            )
            return "ESCALATED"
        else:
            await workflow.execute_activity(
                finalise_activity,
                result.reasoning,
                start_to_close_timeout=timedelta(seconds=10),
            )
            return "FINALISED"
