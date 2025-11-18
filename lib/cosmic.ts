import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  apiEnvironment: 'staging'
})

// Helper function for error handling
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all business goals
export async function getBusinessGoals() {
  try {
    const response = await cosmic.objects
      .find({ type: 'business-goals' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch business goals');
  }
}

// Fetch all performance metrics
export async function getPerformanceMetrics() {
  try {
    const response = await cosmic.objects
      .find({ type: 'performance-metrics' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch performance metrics');
  }
}

// Fetch all experiments
export async function getExperiments() {
  try {
    const response = await cosmic.objects
      .find({ type: 'experiments' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch experiments');
  }
}

// Fetch all insights
export async function getInsights() {
  try {
    const response = await cosmic.objects
      .find({ type: 'insights' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch insights');
  }
}

// Fetch all agent actions
export async function getAgentActions() {
  try {
    const response = await cosmic.objects
      .find({ type: 'agent-actions' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch agent actions');
  }
}