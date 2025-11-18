// Base Cosmic object interface
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Select dropdown value types
type AgentType = 'revenue_optimization' | 'customer_acquisition' | 'customer_retention' | 'operational_efficiency' | 'market_intelligence';
type PriorityLevel = 'critical' | 'high' | 'medium' | 'low';
type GoalStatus = 'on_track' | 'at_risk' | 'blocked' | 'achieved' | 'missed';
type ActionStatus = 'planned' | 'in_progress' | 'completed' | 'blocked' | 'cancelled';
type ExperimentStatus = 'draft' | 'running' | 'completed' | 'stopped';
type InsightStatus = 'new' | 'under_review' | 'actioned' | 'monitored' | 'dismissed';
type TrendDirection = 'up' | 'down' | 'stable';
type MetricCategory = 'revenue' | 'acquisition' | 'retention' | 'engagement' | 'efficiency' | 'conversion';

// Business Goals
interface BusinessGoal extends CosmicObject {
  type: 'business-goals';
  metadata: {
    goal_title: string;
    owner_agent: {
      key: AgentType;
      value: string;
    };
    target_metric: string;
    baseline_value: string;
    current_value: string;
    target_value: string;
    progress_percentage?: number;
    deadline: string;
    priority: {
      key: PriorityLevel;
      value: string;
    };
    status: {
      key: GoalStatus;
      value: string;
    };
    key_results?: Array<{
      kr: string;
      current: string | number;
      target: string | number;
      status: string;
    }>;
    related_actions?: AgentAction[];
    weekly_updates?: Array<{
      week: string;
      progress: string;
      insights: string;
      blockers: string;
      next: string;
    }>;
    agent_notes?: string;
  };
}

// Performance Metrics
interface PerformanceMetric extends CosmicObject {
  type: 'performance-metrics';
  metadata: {
    metric_name: string;
    metric_category: {
      key: MetricCategory;
      value: string;
    };
    metric_current_value: string;
    previous_value?: string;
    change_percentage?: string;
    trend_direction: {
      key: TrendDirection;
      value: string;
    };
    historical_data?: Array<{
      date: string;
      value: number;
    }>;
    measuring_agent?: {
      key: AgentType;
      value: string;
    };
    related_goals?: BusinessGoal[];
    measurement_date: string;
    agent_analysis?: string;
  };
}

// Experiments
interface Experiment extends CosmicObject {
  type: 'experiments';
  metadata: {
    experiment_name: string;
    running_agent: {
      key: AgentType;
      value: string;
    };
    hypothesis: string;
    experiment_type: {
      key: string;
      value: string;
    };
    experiment_status: {
      key: ExperimentStatus;
      value: string;
    };
    variants?: Record<string, any>;
    success_metric: string;
    results_data?: Record<string, any>;
    winner?: string;
    experiment_confidence_level?: string;
    impact?: string;
    start_date: string;
    end_date?: string;
    sample_size?: number;
    experiment_related_goal?: BusinessGoal;
    agent_conclusion?: string;
  };
}

// Insights
interface Insight extends CosmicObject {
  type: 'insights';
  metadata: {
    insight_title: string;
    source_agent: {
      key: AgentType;
      value: string;
    };
    insight_type: {
      key: string;
      value: string;
    };
    confidence_level: {
      key: string;
      value: string;
    };
    description: string;
    insight_supporting_data?: Record<string, any>;
    potential_impact?: string;
    recommended_actions?: Array<{
      action: string;
      expected_impact: string;
      effort: string;
    }>;
    priority_score?: number;
    insight_status: {
      key: InsightStatus;
      value: string;
    };
    created_actions?: AgentAction[];
    discovery_date: string;
  };
}

// Agent Actions
interface AgentAction extends CosmicObject {
  type: 'agent-actions';
  metadata: {
    action_title: string;
    agent: {
      key: AgentType;
      value: string;
    };
    action_type: {
      key: string;
      value: string;
    };
    priority: {
      key: PriorityLevel;
      value: string;
    };
    action_status: {
      key: ActionStatus;
      value: string;
    };
    expected_impact?: string;
    actual_impact?: string;
    confidence_score?: number;
    description: string;
    supporting_data?: Record<string, any>;
    related_goal?: BusinessGoal;
    related_experiment?: Experiment;
    started_date?: string;
    completed_date?: string;
    learning_notes?: string;
  };
}

// API response types
interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

// Export all types
export type {
  CosmicObject,
  BusinessGoal,
  PerformanceMetric,
  Experiment,
  Insight,
  AgentAction,
  CosmicResponse,
  AgentType,
  PriorityLevel,
  GoalStatus,
  ActionStatus,
  ExperimentStatus,
  InsightStatus,
  TrendDirection,
  MetricCategory,
};