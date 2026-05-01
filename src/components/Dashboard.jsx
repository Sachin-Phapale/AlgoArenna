import React from 'react';

const Dashboard = ({ onGetStarted }) => {
  const features = [
    {
      icon: '📚',
      title: 'Track Progress',
      description: 'Monitor your DSA learning journey with detailed progress tracking'
    },
    {
      icon: '⭐',
      title: 'Mark Favorites',
      description: 'Star important problems to revisit them easily'
    },
    {
      icon: '📝',
      title: 'Add Notes',
      description: 'Keep personal notes and insights for each problem'
    },
    {
      icon: '📊',
      title: 'Visual Analytics',
      description: 'See your progress with beautiful charts and statistics'
    },
    {
      icon: '🔄',
      title: 'Revision Tracking',
      description: 'Track how many times you\'ve revisited each topic'
    },
    {
      icon: '📱',
      title: 'Cross-Device Sync',
      description: 'Access your progress from any device, anywhere'
    }
  ];

  const stats = [
    { number: '214+', label: 'DSA Problems' },
    { number: '10+', label: 'Categories' },
    { number: '5', label: 'Platforms' },
    { number: '∞', label: 'Learning Potential' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Master DSA with
              <span className="text-primary block">AlgoArena</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Your comprehensive platform for tracking Data Structures and Algorithms progress.
              Organize, practice, and master 214+ problems across multiple platforms.
            </p>
            <button
              onClick={onGetStarted}
              className="bg-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-dark transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-transform"
            >
              Get Started Free
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Excel
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to make your DSA learning journey organized, efficient, and enjoyable.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of developers who are mastering DSA with AlgoArena.
          </p>
          <button
            onClick={onGetStarted}
            className="bg-white text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg"
          >
            Create Your Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
