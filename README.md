# 🤖 Autonomous AI Agents Dashboard

![App Preview](https://imgix.cosmicjs.com/09581150-c436-11f0-885f-6dd039c126d9-photo-1460925895917-afdab827c52f-1763439680513.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A powerful, real-time dashboard showcasing autonomous AI agents working collaboratively to achieve business goals. Track metrics, experiments, insights, and autonomous actions taken by intelligent agents to optimize your business.

## ✨ Features

- **Real-Time Multi-Agent Dashboard**: Monitor 5 specialized AI agents working simultaneously
- **Business Goal Tracking**: Track progress toward revenue, acquisition, and retention goals
- **Performance Metrics**: Visualize MRR, CAC, churn rate with trend analysis
- **Experiment Results**: View detailed A/B test results with statistical confidence
- **AI-Generated Insights**: Discover patterns and opportunities identified by agents
- **Agent Action Tracking**: See autonomous optimizations and their business impact
- **Responsive Design**: Beautiful interface optimized for all devices
- **Real-Time Updates**: Dynamic content fetching from Cosmic CMS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=691bf1193b624b0a8ddd7e20&clone_repository=691bf54a3b624b0a8ddd7e4d)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "What's an app that we can build that can show off the benefits of using autonomous agents to build our Cosmic application?"

### Code Generation Prompt

> Based on the content model I created for "What's an app that we can build that can show off the benefits of using autonomous agents to build our Cosmic application?", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🚀 Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless CMS for content management
- **Cosmic SDK** - Official SDK for data fetching

## 📋 Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with the AI Agents content model

## 🛠️ Installation

1. **Clone this repository**
```bash
git clone <your-repo-url>
cd autonomous-agents-dashboard
```

2. **Install dependencies**
```bash
bun install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
```

## 🎯 Cosmic SDK Examples

### Fetch Business Goals with Progress
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: goals } = await cosmic.objects
  .find({ type: 'business-goals' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Access goal data
goals.forEach(goal => {
  console.log(`${goal.title}: ${goal.metadata.progress_percentage}%`)
})
```

### Query Performance Metrics with Trends
```typescript
const { objects: metrics } = await cosmic.objects
  .find({ 
    type: 'performance-metrics',
    'metadata.metric_category': 'revenue'
  })
  .props(['id', 'title', 'metadata'])
  .depth(1)

// Access metric trend data
metrics.forEach(metric => {
  console.log(`${metric.metadata.metric_name}: ${metric.metadata.trend_direction.value}`)
})
```

### Fetch Experiment Results
```typescript
const { objects: experiments } = await cosmic.objects
  .find({ type: 'experiments' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Access experiment data with related goals
experiments.forEach(exp => {
  console.log(`${exp.metadata.experiment_name}: ${exp.metadata.winner}`)
  if (exp.metadata.experiment_related_goal) {
    console.log(`Related Goal: ${exp.metadata.experiment_related_goal.title}`)
  }
})
```

## 🌐 Cosmic CMS Integration

This application uses Cosmic's powerful content modeling to structure AI agent data:

### Content Types Used

1. **Business Goals** - Track measurable objectives with progress
   - Owner agent assignment
   - Target metrics and values
   - Progress percentage calculation
   - Key results and weekly updates

2. **Performance Metrics** - Real-time business metrics
   - Category classification (revenue, acquisition, retention)
   - Historical data tracking
   - Trend analysis
   - Agent insights

3. **Experiments** - A/B test results and analysis
   - Running agent assignment
   - Hypothesis and variants
   - Results data with statistical confidence
   - Winner determination and impact

4. **Insights** - AI-discovered patterns
   - Confidence levels
   - Supporting data
   - Recommended actions
   - Priority scoring

5. **Agent Actions** - Autonomous optimizations
   - Action types and priorities
   - Expected vs actual impact
   - Confidence scores
   - Learning notes

### Key Features

- **Deep Queries**: Uses `depth(1)` to fetch related objects (goals linked to metrics, etc.)
- **Select Dropdowns**: Agent assignments, statuses, priorities all use select-dropdown metafields
- **JSON Metafields**: Complex data like historical trends, key results, and variants stored as JSON
- **Object Relationships**: Goals, experiments, and actions are linked via object metafields

## 🚀 Development

Start the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## 📦 Building for Production

```bash
bun run build
bun run start
```

## 🌐 Deployment Options

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the button above
2. Connect your GitHub repository
3. Add environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
4. Deploy!

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Click the button above
2. Connect your repository
3. Add environment variables in Netlify dashboard
4. Deploy!

## 📚 Learn More

- [Cosmic Documentation](https://www.cosmicjs.com/docs)
- [Cosmic SDK Reference](https://www.cosmicjs.com/docs/api-reference/sdk)
- [Next.js Documentation](https://nextjs.org/docs)

<!-- README_END -->