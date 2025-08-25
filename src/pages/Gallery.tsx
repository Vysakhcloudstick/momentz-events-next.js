import { useState } from "react";
import { Play, Download, Share2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Gallery = () => {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);

  const photos = [
    {
      id: 1,
      src: "/api/placeholder/400/300",
      alt: "Wedding Reception",
      event: "Wedding",
      likes: 24,
      category: "Receptions"
    },
    {
      id: 2,
      src: "/api/placeholder/400/400",
      alt: "Corporate Event",
      event: "Corporate",
      likes: 18,
      category: "Corporate"
    },
    {
      id: 3,
      src: "/api/placeholder/300/400",
      alt: "Birthday Celebration",
      event: "Birthday",
      likes: 32,
      category: "Birthdays"
    },
    {
      id: 4,
      src: "/api/placeholder/500/300",
      alt: "Product Launch",
      event: "Corporate",
      likes: 15,
      category: "Launches"
    },
    {
      id: 5,
      src: "/api/placeholder/400/500",
      alt: "Anniversary Party",
      event: "Anniversary",
      likes: 28,
      category: "Celebrations"
    },
    {
      id: 6,
      src: "/api/placeholder/350/300",
      alt: "Graduation Party",
      event: "Graduation",
      likes: 21,
      category: "Graduations"
    }
  ];

  const videos = [
    {
      id: 1,
      thumbnail: "/api/placeholder/400/300",
      title: "Wedding Highlights Reel",
      duration: "3:45",
      event: "Wedding",
      views: 156,
      category: "Weddings"
    },
    {
      id: 2,
      thumbnail: "/api/placeholder/400/300",
      title: "Corporate Event Coverage",
      duration: "5:20",
      event: "Corporate",
      views: 89,
      category: "Corporate"
    },
    {
      id: 3,
      thumbnail: "/api/placeholder/400/300",
      title: "Birthday Party Moments",
      duration: "2:15",
      event: "Birthday",
      views: 203,
      category: "Birthdays"
    },
    {
      id: 4,
      thumbnail: "/api/placeholder/400/300",
      title: "Product Launch Event",
      duration: "4:30",
      event: "Corporate",
      views: 127,
      category: "Launches"
    }
  ];

  const categories = ['All', 'Weddings', 'Corporate', 'Birthdays', 'Celebrations', 'Graduations', 'Launches'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPhotos = selectedCategory === 'All' 
    ? photos 
    : photos.filter(photo => photo.category === selectedCategory);

  const filteredVideos = selectedCategory === 'All' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Hero Section */}
      <section className="relative pt-28 pb-16 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,theme(colors.primary/0.1),transparent)] bg-[radial-gradient(circle_at_70%_80%,theme(colors.secondary/0.1),transparent)]" />
        
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
            Event Gallery
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore our collection of memorable moments captured at various events
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="transition-all duration-300"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-card rounded-full p-1 shadow-lg border">
              <Button
                variant={activeTab === 'photos' ? 'default' : 'ghost'}
                size="lg"
                onClick={() => setActiveTab('photos')}
                className="rounded-full px-8"
              >
                Photos ({filteredPhotos.length})
              </Button>
              <Button
                variant={activeTab === 'videos' ? 'default' : 'ghost'}
                size="lg"
                onClick={() => setActiveTab('videos')}
                className="rounded-full px-8"
              >
                Videos ({filteredVideos.length})
              </Button>
            </div>
          </div>

          {/* Photos Grid */}
          {activeTab === 'photos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPhotos.map((photo) => (
                <Card 
                  key={photo.id} 
                  className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                  onClick={() => setSelectedMedia(`photo-${photo.id}`)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button size="icon" variant="secondary" className="h-8 w-8">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Badge variant="secondary" className="mb-2">
                        {photo.category}
                      </Badge>
                      <div className="flex items-center justify-between text-white">
                        <span className="text-sm font-medium">{photo.event}</span>
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="ghost" className="h-6 w-6 text-white hover:bg-white/20">
                            <Share2 className="h-3 w-3" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-6 w-6 text-white hover:bg-white/20">
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Videos Grid */}
          {activeTab === 'videos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVideos.map((video) => (
                <Card 
                  key={video.id} 
                  className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                  onClick={() => setSelectedMedia(`video-${video.id}`)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:bg-white/30 transition-colors duration-300">
                        <Play className="h-8 w-8 text-white fill-white" />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="bg-black/60 text-white">
                        {video.duration}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge variant="secondary" className="mb-2">
                        {video.category}
                      </Badge>
                      <h3 className="text-white font-semibold text-lg mb-1 line-clamp-2">
                        {video.title}
                      </h3>
                      <p className="text-white/80 text-sm">
                        {video.views} views
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-primary to-secondary py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Want Us to Capture Your Next Event?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Let's create beautiful memories together. Get in touch to discuss your event photography and videography needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="font-semibold">
              Get a Quote
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
              View Our Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;