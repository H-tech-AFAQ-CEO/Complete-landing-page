import { Zap, Shield, Users, Globe, Sparkles, Target } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Experience blazing fast performance with our optimized infrastructure.',
    color: 'from-yellow-400 to-orange-500'
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your data is protected with enterprise-grade security and encryption.',
    color: 'from-blue-400 to-blue-600'
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work seamlessly with your team in real-time, anywhere in the world.',
    color: 'from-purple-400 to-pink-500'
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Deploy your projects globally with our worldwide CDN network.',
    color: 'from-green-400 to-teal-500'
  },
  {
    icon: Sparkles,
    title: 'AI Powered',
    description: 'Leverage artificial intelligence to automate and enhance your workflow.',
    color: 'from-indigo-400 to-purple-600'
  },
  {
    icon: Target,
    title: 'Goal Focused',
    description: 'Track your progress and achieve your goals with smart analytics.',
    color: 'from-red-400 to-pink-500'
  }
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to help you build, launch, and scale your projects with confidence.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl border border-gray-200 hover:border-transparent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
