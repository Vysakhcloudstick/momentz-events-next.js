import { useEffect, useState } from "react";
import { Play, Download, Share2, Heart, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchcategories, fetchEventPictures, fetchEventVideos } from "@/redux/slice/eventSlice";
import { Link, useNavigate } from "react-router-dom";




const Gallery = () => {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [selectedMedia, setSelectedMedia] = useState<{ type: 'photo' | 'video', item: any, index: number } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // NEW STATE: Track if the video is playing inside the modal
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { eventPictureData,eventVideoData,categoryData } = useAppSelector((state) => state.event)

  console.log("SleectedMedia",selectedMedia)

  console.log("eventVedios", eventVideoData)
  const dispatch = useAppDispatch()
  const navigate =useNavigate()

  useEffect(() => {
    dispatch(fetchEventPictures())
    dispatch(fetchEventVideos())
    dispatch(fetchcategories())
  }, [dispatch])


  const photos = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "Elegant Wedding Reception",
      event: "Wedding",
      likes: 124,
      category: "Weddings"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
      alt: "Corporate Conference Setup",
      event: "Corporate",
      likes: 89,
      category: "Corporate"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80",
      alt: "Birthday Celebration with Balloons",
      event: "Birthday",
      likes: 156,
      category: "Birthdays"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "Product Launch Event Stage",
      event: "Corporate",
      likes: 78,
      category: "Launches"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "Anniversary Dinner Party",
      event: "Anniversary",
      likes: 203,
      category: "Celebrations"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1523050854058-8df90110c9d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "Graduation Ceremony Celebration",
      event: "Graduation",
      likes: 134,
      category: "Graduations"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2087&q=80",
      alt: "Outdoor Wedding Ceremony",
      event: "Wedding",
      likes: 267,
      category: "Weddings"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
      alt: "Corporate Gala Dinner",
      event: "Corporate",
      likes: 92,
      category: "Corporate"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "Kids Birthday Party Fun",
      event: "Birthday",
      likes: 145,
      category: "Birthdays"
    },
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?ixlib=rb-4.0.3&ixid=M3wxnjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2062&q=80",
      alt: "Elegant Table Setting",
      event: "Wedding",
      likes: 189,
      category: "Weddings"
    },
    {
      id: 11,
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "Conference Networking Event",
      event: "Corporate",
      likes: 67,
      category: "Corporate"
    },
    {
      id: 12,
      src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "Sweet Sixteen Celebration",
      event: "Birthday",
      likes: 178,
      category: "Birthdays"
    }
  ];

  const videos = [
    {
      id: 1,
      thumbnail: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2087&q=80",
      title: "Wedding Highlights Reel",
      duration: "3:45",
      event: "Wedding",
      views: 1256,
      category: "Weddings",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    },
    {
      id: 2,
      thumbnail: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2126&q=80",
      title: "Corporate Event Coverage",
      duration: "5:20",
      event: "Corporate",
      views: 892,
      category: "Corporate",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
    },
    {
      id: 3,
      thumbnail: "https://images.unsplash.com/photo-1558618666-fbd6c506cd57?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2006&q=80",
      title: "Birthday Party Moments",
      duration: "2:15",
      event: "Birthday",
      views: 2034,
      category: "Birthdays",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
    },
    {
      id: 4,
      thumbnail: "https://images.unsplash.com/photo-1559223607-b4d0555ae227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Product Launch Event",
      duration: "4:30",
      event: "Corporate",
      views: 1278,
      category: "Launches",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
    },
    {
      id: 5,
      thumbnail: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Graduation Ceremony Highlights",
      duration: "6:12",
      event: "Graduation",
      views: 856,
      category: "Graduations",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
    },
    {
      id: 6,
      thumbnail: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Anniversary Celebration",
      duration: "3:28",
      event: "Anniversary",
      views: 1456,
      category: "Celebrations",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
    },
    {
      id: 7,
      thumbnail: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Outdoor Wedding Ceremony",
      duration: "7:45",
      event: "Wedding",
      views: 3245,
      category: "Weddings",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
    },
    {
      id: 8,
      thumbnail: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Corporate Gala Night",
      duration: "4:56",
      event: "Corporate",
      views: 723,
      category: "Corporate",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEventPictures = selectedCategory === 'All'
    ? eventPictureData
    : eventPictureData.filter(photo => photo.category === selectedCategory);

  const filtertedEventVideo = selectedCategory === 'All'
    ? eventVideoData
    : eventVideoData.filter(video => video.category === selectedCategory);

  const openMedia = (type: 'photo' | 'video', item: any, index: number) => {
    setSelectedMedia({ type, item, index });
    setIsModalOpen(true);
    // Reset playing state whenever a new video/photo is opened
    setIsVideoPlaying(false); 
  };

  const closeMedia = () => {
    setSelectedMedia(null);
    setIsModalOpen(false);
    setIsVideoPlaying(false);
  };

  const handlePlayVideo = (e: React.MouseEvent<HTMLDivElement>) => {
      const videoElement = e.currentTarget.querySelector('video');
      if (videoElement) {
          videoElement.play();
          setIsVideoPlaying(true);
      }
  };

  const navigateMedia = (direction: 'prev' | 'next') => {
    if (!selectedMedia) return;

    const currentItems = selectedCategory === 'All'
      ? (selectedMedia.type === 'photo' ? eventPictureData : eventVideoData)
      : (selectedMedia.type === 'photo' ? filteredEventPictures : filtertedEventVideo);
      
    const currentIndex = selectedMedia.index;
    let newIndex;

    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : currentItems.length - 1;
    } else {
      newIndex = currentIndex < currentItems.length - 1 ? currentIndex + 1 : 0;
    }

    setSelectedMedia({
      type: selectedMedia.type,
      item: currentItems[newIndex],
      index: newIndex
    });
    // Reset playing state when navigating
    setIsVideoPlaying(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/8 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-1/3 w-96 h-96 bg-accent/6 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent text-sm font-medium rounded-full mb-6">
              Visual Portfolio
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-8 leading-tight">
            <span className="text-slate-800">Event</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
              Gallery
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-light mb-12">
            Explore our collection of memorable moments captured at various events.
            From intimate celebrations to grand occasions, witness the magic we create.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categoryData?.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.categoryTab)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${selectedCategory === category.categoryTab
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white/80 backdrop-blur-sm text-slate-700 hover:bg-white shadow-lg border border-slate-200'
                  }`}
              >
                {category.categoryTab}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" className="w-full h-16 text-slate-100">
            <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" fill="currentColor" />
          </svg>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-slate-100 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-12 pt-8">
            <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
              <button
                onClick={() => setActiveTab('photos')}
                className={`px-8 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === 'photos'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-800'
                  }`}
              >
                Photos ({eventPictureData.length})
              </button>
              <button
                onClick={() => setActiveTab('videos')}
                className={`px-8 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === 'videos'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-800'
                  }`}
              >
                Videos ({eventVideoData.length})
              </button>
            </div>
          </div>

          {/* Photos Grid */}
          {activeTab === 'photos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredEventPictures?.map((photo, index) => (
                <Card
                  key={photo.id}
                  className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-white border-gray-200"
                  onClick={() => openMedia('photo', photo, index)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={`https://stapi.abhilashca.site${photo.image.url}`}
                      alt={photo.title}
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
                        <span className="text-sm font-medium">{photo.Event}</span>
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
              {filtertedEventVideo?.map((video, index) => (
                <Card
                  key={video.id}
                  className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-white border-gray-200"
                  onClick={() => openMedia('video', video, index)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={`https://stapi.abhilashca.site${video.thumbnail.url}`}
                      alt={video.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white/30 backdrop-blur-sm rounded-full p-4 group-hover:bg-white/50 transition-colors duration-300">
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

      {/* Media Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-6xl w-full h-[90vh] p-0 bg-black/95 border-none object-contain">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Navigation Buttons */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
              onClick={() => navigateMedia('prev')}
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
              onClick={() => navigateMedia('next')}
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            {/* Media Content */}
            {selectedMedia && (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 max-h-[90vh]  overflow-auto">
                {selectedMedia.type === 'photo' ? (
                  <div className="relative max-w-full max-h-full">
                    <img
                      src={`https://stapi.abhilashca.site${selectedMedia.item.image.url}`}
                      alt={selectedMedia.item.title}
                      className="max-h-full object-contain"
                    />
                    <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-4">
                      <div className="flex items-center justify-between text-white">
                        <div>
                          <Badge variant="secondary" className="mb-2">
                            {selectedMedia.item.category}
                          </Badge>
                          <h3 className="text-xl font-semibold">{selectedMedia.item.title}</h3>
                          <p className="text-white/80">{selectedMedia.item.event} Event</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                            <Heart className="h-5 w-5" />
                          </Button>
                          <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                            <Share2 className="h-5 w-5" />
                          </Button>
                          <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                            <Download className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  // *** VIDEO LOGIC MODIFIED FOR PLAY BUTTON OVERLAY ***
                  <div 
                    className="relative w-full h-full flex items-center justify-center overflow-hidden cursor-pointer"
                    onClick={!isVideoPlaying ? handlePlayVideo : undefined}
                  >
                    <video
                      controls
                      className="w-auto max-h-full object-fit"
                      poster={`https://stapi.abhilashca.site${selectedMedia.item.thumbnail.url}`}
                      src={`https://stapi.abhilashca.site${selectedMedia.item.video.url}`}
                      onPlay={() => setIsVideoPlaying(true)}
                      onPause={() => setIsVideoPlaying(false)}
                      onEnded={() => setIsVideoPlaying(false)}
                    >
                      Your browser does not support the video tag.
                    </video>

                    {/* Play Button Overlay (Visible when not playing) */}
                    {!isVideoPlaying && (
                        <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/40 transition-opacity duration-300">
                            <div className="bg-white/30 backdrop-blur-sm rounded-full p-6 transition-colors duration-300 hover:bg-white/50">
                                <Play className="h-12 w-12 text-white fill-white" />
                            </div>
                        </div>
                    )}
                    
                    {/* Media Info Card */}
                    <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-4 z-20">
                      <div className="flex items-center justify-between text-white">
                        <div>
                          <Badge variant="secondary" className="mb-2">
                            {selectedMedia.item.category}
                          </Badge>
                          <h3 className="text-xl font-semibold">{selectedMedia.item.title}</h3>
                          <div className="flex items-center gap-4 text-white/80 text-sm">
                            <span>{selectedMedia.item.duration}</span>
                            <span>{selectedMedia.item.views.toLocaleString()} views</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                            <Heart className="h-5 w-5" />
                          </Button>
                          <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                            <Share2 className="h-5 w-5" />
                          </Button>
                          <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                            <Download className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  // *** END VIDEO LOGIC MODIFIED ***
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Call to Action */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-light mb-6 text-slate-900">
            Want Us to <span className="text-primary font-normal">Capture Your Next Event?</span>
          </h2>
          <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
            Let's create beautiful memories together. Get in touch to discuss your event photography and videography needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => navigate('/contact')} size="lg" className="bg-primary hover:bg-primary/90 text-white px-8">
              Get a Quote
            </Button>
            {/* <Button onClick={() => navigate('/hire')} size="lg" variant="outline" className="border-gray-300 hover:bg-gray-50">
              View Our Services
            </Button> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;