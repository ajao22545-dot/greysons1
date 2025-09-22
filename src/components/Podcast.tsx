import React, { useState } from 'react';
import { Mic, Play, ExternalLink, Headphones, ChevronDown, ChevronUp } from 'lucide-react';

const Podcast: React.FC = () => {
  const [expandedEpisode, setExpandedEpisode] = useState<number | null>(null);

  const platforms = [
    { 
      name: "Apple Podcasts", 
      url: "https://podcasts.apple.com/us/podcast/greyson-s-choice/id1234567890", 
      icon: "🎧",
      color: "from-gray-600 to-gray-700"
    },
    { 
      name: "Spotify", 
      url: "https://open.spotify.com/show/greysonschoice", 
      icon: "🎵",
      color: "from-green-600 to-green-700"
    },
    { 
      name: "Google Podcasts", 
      url: "https://podcasts.google.com/feed/greysonschoice", 
      icon: "📻",
      color: "from-blue-600 to-blue-700"
    },
    { 
      name: "YouTube", 
      url: "https://www.youtube.com/channel/UCjQd87p3UbsHmUWxVkxJlUw", 
      icon: "📺",
      color: "from-red-600 to-red-700"
    }
  ];

  const recentEpisodes = [
    {
      title: "Navigating Family Court: A Survivor's Guide",
      description: "Essential strategies for protecting yourself and your children in family court proceedings. We discuss documentation, legal representation, and safety planning.",
      fullDescription: "In this comprehensive episode, we dive deep into the complexities of family court proceedings for domestic violence survivors. Our expert guests share practical advice on preparing for court, understanding your rights, and protecting your children throughout the legal process. We cover topics including evidence collection, working with attorneys, and maintaining safety during high-conflict custody disputes.",
      duration: "45 min",
      date: "March 15, 2024",
      guests: "Legal Expert Sarah Johnson, Survivor Advocate Maria Rodriguez"
    },
    {
      title: "Understanding Domestic Violence Trauma",
      description: "How trauma affects children and families, and the importance of trauma-informed care in legal and therapeutic settings.",
      fullDescription: "This episode explores the profound impact of domestic violence trauma on both children and adult survivors. We discuss how trauma manifests in different ways, the importance of trauma-informed approaches in family court, and healing strategies that support recovery. Our guests share insights on recognizing trauma responses and creating supportive environments for survivors.",
      duration: "38 min",
      date: "March 8, 2024",
      guests: "Dr. Emily Chen, Trauma Therapist; David Martinez, Child Advocate"
    },
    {
      title: "Legal Reform: Changing the System",
      description: "Current legislative efforts to improve family court responses to domestic violence and protect children in custody cases.",
      fullDescription: "Join us as we examine ongoing legislative initiatives aimed at reforming family court systems nationwide. We discuss recent policy changes, advocacy efforts, and the importance of systemic reform in protecting children and survivors. Our guests share updates on current legislation and how advocates can get involved in reform efforts.",
      duration: "52 min",
      date: "March 1, 2024",
      guests: "State Representative Lisa Thompson, Policy Advocate James Wilson"
    },
    {
      title: "Building Support Networks",
      description: "The importance of community support for survivors and how to build effective support systems during difficult times.",
      fullDescription: "This episode focuses on the critical role of support networks in the healing journey. We explore how to identify trustworthy supporters, build professional networks, and create community connections that provide both emotional and practical assistance. Our guests share strategies for overcoming isolation and building meaningful relationships.",
      duration: "41 min",
      date: "February 22, 2024",
      guests: "Support Group Facilitator Anna Davis, Community Organizer Michael Brown"
    },
    {
      title: "Children's Voices in Family Court",
      description: "How children's perspectives are considered in custody decisions and ways to ensure their voices are heard and protected.",
      fullDescription: "We examine the complex issue of children's participation in family court proceedings. This episode covers guardian ad litem roles, child interviews, and age-appropriate ways to include children's perspectives while protecting them from further trauma. Our experts discuss best practices and recent developments in child advocacy within the legal system.",
      duration: "47 min",
      date: "February 15, 2024",
      guests: "Guardian ad Litem Rebecca Foster, Child Psychologist Dr. Kevin Park"
    },
    {
      title: "Financial Safety and Independence",
      description: "Practical strategies for achieving financial independence and security after leaving an abusive relationship.",
      fullDescription: "This practical episode addresses the financial challenges faced by domestic violence survivors. We cover topics including financial safety planning, rebuilding credit, accessing resources, and achieving long-term financial independence. Our guests provide actionable advice for overcoming economic barriers to safety and stability.",
      duration: "44 min",
      date: "February 8, 2024",
      guests: "Financial Counselor Patricia Lee, Economic Empowerment Specialist Robert Kim"
    }
  ];

  const toggleEpisode = (index: number) => {
    setExpandedEpisode(expandedEpisode === index ? null : index);
  };

  return (
    <section id="podcast" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-white via-purple-50/30 to-blue-50/20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-400/5 via-blue-400/5 to-emerald-400/5 animate-gradient"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 relative z-10">
          <div className="flex justify-center mb-6 sm:mb-8 animate-fade-in-up">
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-full p-4 sm:p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-110 group">
              <Mic className="h-10 w-10 sm:h-12 lg:h-14 sm:w-12 lg:w-14 text-purple-600 group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 lg:mb-8 animate-fade-in-up animation-delay-200">Greyson's Choice Podcast</h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-400 px-4">
            Listen to insightful conversations about family life, domestic violence, and navigating legal challenges. 
            Our podcast features expert interviews, survivor stories, and practical guidance for families in crisis.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 lg:gap-12 relative z-10">
          {/* Podcast Info & Platforms */}
          <div className="xl:col-span-1 animate-fade-in-up animation-delay-600">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 sticky top-24">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">What You'll Discover</h3>
              <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-10">
                <div className="flex items-start space-x-3">
                  <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-full p-2 sm:p-3 mt-1 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 flex-shrink-0">
                    <Headphones className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Expert Insights</h4>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">Conversations with legal experts, therapists, and advocates.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full p-2 sm:p-3 mt-1 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 flex-shrink-0">
                    <Play className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Real Stories</h4>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">Inspiring survivor stories and journeys of healing.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-full p-2 sm:p-3 mt-1 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 flex-shrink-0">
                    <Mic className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Practical Guidance</h4>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">Actionable advice for navigating complex legal situations.</p>
                  </div>
                </div>
              </div>

              {/* Platforms */}
              <h4 className="text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Listen on Your Favorite Platform</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-3 sm:gap-4">
                {platforms.map((platform, index) => (
                  <a
                    key={index}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-3 sm:p-4 border border-gray-200 rounded-xl hover:border-transparent hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group bg-white/50 hover:bg-white"
                  >
                    <span className="text-lg sm:text-xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">{platform.icon}</span>
                    <span className="font-medium text-gray-900 group-hover:text-purple-600 transition-colors duration-300 text-sm sm:text-base flex-1">{platform.name}</span>
                    <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
                  </a>
                ))}
              </div>

              <div className="mt-6 sm:mt-8 text-center">
                <a
                  href="https://greysonschoice.org/podcast"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 group text-sm sm:text-base"
                >
                  <span className="group-hover:scale-105 transition-transform duration-300">Visit Podcast Page</span>
                  <ExternalLink className="ml-2 h-3 w-3 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          </div>

          {/* Recent Episodes */}
          <div className="xl:col-span-2 animate-fade-in-up animation-delay-800">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">Recent Episodes</h3>
            <div className="space-y-4 sm:space-y-6">
              {recentEpisodes.map((episode, index) => (
                <div key={index} className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50 overflow-hidden group">
                  <div className="p-4 sm:p-6 lg:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-2 sm:gap-4">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors duration-300 leading-tight">{episode.title}</h4>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2 text-xs sm:text-sm text-gray-500">
                          <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium">{episode.duration}</span>
                          <span>{episode.date}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleEpisode(index)}
                        className="flex items-center text-purple-600 hover:text-purple-700 transition-colors duration-300 font-medium text-sm sm:text-base flex-shrink-0 self-start sm:self-center"
                      >
                        {expandedEpisode === index ? (
                          <>
                            <span className="mr-1 sm:mr-2">Less</span>
                            <ChevronUp className="h-4 w-4" />
                          </>
                        ) : (
                          <>
                            <span className="mr-1 sm:mr-2">More</span>
                            <ChevronDown className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                    
                    <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed group-hover:text-gray-700 transition-colors duration-300 text-sm sm:text-base">
                      {expandedEpisode === index ? episode.fullDescription : episode.description}
                    </p>
                    
                    {expandedEpisode === index && (
                      <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gray-50 rounded-xl border-l-4 border-purple-500">
                        <h5 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Featured Guests:</h5>
                        <p className="text-gray-600 text-sm sm:text-base">{episode.guests}</p>
                      </div>
                    )}
                    
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <button className="flex items-center justify-center sm:justify-start text-purple-600 font-medium hover:text-purple-700 transition-all duration-300 group/btn bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-lg text-sm sm:text-base">
                        <Play className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform duration-300" />
                        Listen Now
                      </button>
                      <a
                        href={`https://greysonschoice.org/podcast/episode-${index + 1}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center sm:justify-start text-gray-600 hover:text-purple-600 transition-colors duration-300 font-medium border border-gray-200 hover:border-purple-300 px-4 py-2 rounded-lg text-sm sm:text-base"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Episode Page
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 sm:mt-12 text-center">
              <a
                href="https://greysonschoice.org/podcast"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 group text-sm sm:text-base"
              >
                <span className="group-hover:scale-105 transition-transform duration-300">View All Episodes</span>
                <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Podcast;