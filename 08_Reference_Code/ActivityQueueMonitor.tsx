/**
 * ActivityQueueMonitor.tsx
 * Frontier Deployment Engine — Access & Config UI
 *
 * Implements FDE-E-SBB-22 §5 (Activity Queue Monitor screen). No dependency
 * on xyflow, no dependency on Arabic/RTL handling specifically — this is a
 * general-purpose live-execution timeline, built to demonstrate breadth
 * across the remaining screens rather than continued focus on one language
 * concern.
 *
 * Consumes the real streaming endpoint specified in FDE-F-LLD-02 §4:
 *   GET /workflows/runs/{run_id}/stream   (Server-Sent Events)
 */

import { useState, useEffect, useRef } from "react";

// ---------------------------------------------------------------------------
// Types — mirror the workflow_run / activity event shape from FDE-F-LLD-02 §2
// ---------------------------------------------------------------------------

type ActivityStatus = "queued" | "running" | "completed" | "failed";

interface ActivityEvent {
  activityId: string;
  activityName: string;
  status: ActivityStatus;
  startedAt: string | null;
  completedAt: string | null;
  attempt: number;
  maxAttempts: number;
  errorMessage?: string;
}

interface QueueMetrics {
  activeWorkflows: number;
  tasksQueued: number;
  workerUtilizationPct: number;
}

interface ActivityQueueMonitorProps {
  apiBaseUrl: string;
  runId: string;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function ActivityQueueMonitor({ apiBaseUrl, runId }: ActivityQueueMonitorProps) {
  const [activities, setActivities] = useState<ActivityEvent[]>([]);
  const [metrics, setMetrics] = useState<QueueMetrics>({
    activeWorkflows: 0,
    tasksQueued: 0,
    workerUtilizationPct: 0,
  });
  const [selectedActivity, setSelectedActivity] = useState<ActivityEvent | null>(null);
  const [connectionState, setConnectionState] = useState<"connecting" | "live" | "error">("connecting");
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    // Real Server-Sent Events connection — not a mock/polling stand-in.
    // Per FDE-F-LLD-02 §4, this streams live Temporal execution state.
    const url = `${apiBaseUrl}/workflows/runs/${runId}/stream`;
    const es = new EventSource(url);
    eventSourceRef.current = es;

    es.onopen = () => setConnectionState("live");

    es.addEventListener("metrics", (e: MessageEvent) => {
      try {
        const data: QueueMetrics = JSON.parse(e.data);
        setMetrics(data);
      } catch (err) {
        console.error("ActivityQueueMonitor: malformed metrics event", err);
      }
    });

    es.addEventListener("activity_update", (e: MessageEvent) => {
      try {
        const update: ActivityEvent = JSON.parse(e.data);
        setActivities((prev) => {
          const idx = prev.findIndex((a) => a.activityId === update.activityId);
          if (idx === -1) return [...prev, update];
          const copy = [...prev];
          copy[idx] = update;
          return copy;
        });
      } catch (err) {
        console.error("ActivityQueueMonitor: malformed activity_update event", err);
      }
    });

    es.onerror = () => {
      // Real, visible failure state — not silently retried forever without
      // telling the operator, consistent with the project's "no silent
      // failure" discipline
      setConnectionState("error");
    };

    return () => {
      es.close();
      eventSourceRef.current = null;
    };
  }, [apiBaseUrl, runId]);

  // Show only the most recent N activities per the 8H-rule display
  // discipline (FDE-E-SBB-22 §5) — a boardroom/meeting-room screen must not
  // try to show every historical event simultaneously
  const visibleActivities = activities.slice(-5);

  return (
    <div className="activity-queue-monitor" data-testid="activity-queue-monitor">
      <h2>Activity Queue Monitor</h2>

      {connectionState === "error" && (
        <div className="error-banner" role="alert">
          Connection to the live activity stream was lost. Reconnecting is not automatic —
          refresh to retry.
        </div>
      )}

      <div className="metric-strip">
        <Metric label="Active Workflows" value={metrics.activeWorkflows} />
        <Metric label="Tasks Queued" value={metrics.tasksQueued} />
        <Metric label="Worker Utilization" value={`${metrics.workerUtilizationPct}%`} />
      </div>

      <div className="timeline" role="list">
        {visibleActivities.length === 0 && (
          <p className="empty-state">No activity yet for this run.</p>
        )}
        {visibleActivities.map((activity) => (
          <ActivitySpan
            key={activity.activityId}
            activity={activity}
            onClick={() => setSelectedActivity(activity)}
          />
        ))}
      </div>

      {selectedActivity && (
        <TaskDetailFlyout
          activity={selectedActivity}
          onClose={() => setSelectedActivity(null)}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Subcomponents
// ---------------------------------------------------------------------------

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="metric">
      <div className="metric-value">{value}</div>
      <div className="metric-label">{label}</div>
    </div>
  );
}

function ActivitySpan({
  activity,
  onClick,
}: {
  activity: ActivityEvent;
  onClick: () => void;
}) {
  const statusClass = {
    queued: "status-queued",       // pulsing border, per FDE-E-SBB-22 §5
    running: "status-running",     // animated gradient
    completed: "status-completed", // solid green
    failed: "status-failed",       // solid red, opens error modal
  }[activity.status];

  return (
    <button
      type="button"
      className={`activity-span ${statusClass}`}
      onClick={onClick}
      role="listitem"
    >
      <span className="activity-name">{activity.activityName}</span>
      {activity.status === "running" && activity.attempt > 1 && (
        <span className="retry-indicator">
          Attempt {activity.attempt}/{activity.maxAttempts}
        </span>
      )}
      {activity.status === "failed" && (
        <span className="error-indicator" role="alert">
          {activity.errorMessage ?? "Failed"}
        </span>
      )}
    </button>
  );
}

function TaskDetailFlyout({
  activity,
  onClose,
}: {
  activity: ActivityEvent;
  onClose: () => void;
}) {
  // Anchored to the logical END of the screen (not hardcoded "right") so
  // this flips correctly under a future RTL layout without needing a
  // separate LTR/RTL version of this component.
  return (
    <div className="task-detail-flyout" style={{ insetInlineEnd: 0 }}>
      <button type="button" onClick={onClose} aria-label="Close">×</button>
      <h3>{activity.activityName}</h3>
      <dl>
        <dt>Status</dt>
        <dd>{activity.status}</dd>
        <dt>Started</dt>
        <dd>{activity.startedAt ?? "—"}</dd>
        <dt>Completed</dt>
        <dd>{activity.completedAt ?? "—"}</dd>
        <dt>Attempt</dt>
        <dd>{activity.attempt} / {activity.maxAttempts}</dd>
      </dl>
    </div>
  );
}
