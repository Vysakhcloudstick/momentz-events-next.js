"use client";
import { useEffect, useState, useMemo, useRef } from "react";
import Image from "next/image";
import { Play, ChevronLeft, ChevronRight, Image as ImageIcon, Video as VideoIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchGalleryPage } from "@/redux/slice/gallerySlice";
import { useRouter } from "next/navigation";
import { cn, strapiUrl } from "@/lib/utils";

function splitTitle(title: string | undefined) {
  if (!title) return { firstPart: "", lastWord: "", isSingleWord: true };
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return { firstPart: title, lastWord: "", isSingleWord: true };
  }
  const lastWord = words.pop() || "";
  const firstPart = words.join(" ");
  return {
    firstPart,
    lastWord,
    isSingleWord: words.length === 0
  };
}

// Strapi titles are often one word ("Christening"); give crawlers and screen readers a full description.
function mediaAlt(item: any, kind: "photo" | "video") {
  const title = (item?.title || "").trim();
  const cat = typeof item?.category === "string" ? item.category : item?.category?.categoryTab || item?.category?.title;
  if (title.split(/\s+/).filter(Boolean).length >= 3) return title;
  const subject = [title, cat].filter((v, i, a) => v && a.indexOf(v) === i).join(" ");
  return `${subject ? subject + " " : ""}event ${kind === "video" ? "video" : "styling"} by Momentz Events, Brisbane`;
}

// Use a mid-size Strapi rendition in the lightbox rather than the multi-megabyte original.
function lightboxUrl(img: any) {
  return img?.formats?.large?.url || img?.formats?.medium?.url || img?.url;
}

const GalleryClient = ({ initialGalleryData = null }: { initialGalleryData?: any }) => {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [selectedMedia, setSelectedMedia] = useState<{ type: 'photo' | 'video', item: any, index: number } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { data: reduxData } = useAppSelector((state) => state.gallery)
  const data = reduxData || initialGalleryData;
  const eventPictureData = data?.Images || []
  const eventVideoData = data?.videos || []
  const rawCategoryData = data?.categories || data?.category || []
  
  const categoryData = useMemo(() => {
    // Hide filters with nothing in them (e.g. Graduations, Corporate) so no filter shows an empty grid.
    const nameOf = (m: any) =>
      (typeof m.category === "string" ? m.category : m.category?.categoryTab || m.category?.title)?.trim().toLowerCase();
    const used = new Set([...eventPictureData, ...eventVideoData].map(nameOf));
    const cats = [...rawCategoryData].filter((c: any) => {
      const n = (c.categoryTab || c.title)?.trim().toLowerCase();
      return n === "all" || used.has(n);
    });
    if (!cats.some(c => (c.categoryTab || c.title)?.trim().toLowerCase() === "all")) {
      cats.unshift({ id: -1, categoryTab: "All" });
    }
    return cats;
  }, [rawCategoryData, eventPictureData, eventVideoData]);

  const headerSection = data?.headerSection

  const dispatch = useAppDispatch()
  const router = useRouter()

  const primaryColor = '#BB9D77'; 
  const darkTextColor = '#3A332C'; 
  const lightAccentColor = '#8C8681'; 
  const canvasColor = '#F5F2ED'; 
  const borderColor = '#E5E0DA'; 

  useEffect(() => {
    dispatch(fetchGalleryPage())
  }, [dispatch])

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEventPictures = useMemo(() =>
    selectedCategory.trim().toLowerCase() === 'all'
      ? eventPictureData
      : eventPictureData.filter(photo => {
          const catName = typeof photo.category === 'string' 
            ? photo.category 
            : (photo.category?.categoryTab || photo.category?.title);
          return catName?.trim().toLowerCase() === selectedCategory.trim().toLowerCase();
        }),
    [eventPictureData, selectedCategory]
  );

  const filtertedEventVideo = useMemo(() =>
    selectedCategory.trim().toLowerCase() === 'all'
      ? eventVideoData
      : eventVideoData.filter(video => {
          const catName = typeof video.category === 'string' 
            ? video.category 
            : (video.category?.categoryTab || video.category?.title);
          return catName?.trim().toLowerCase() === selectedCategory.trim().toLowerCase();
        }),
    [eventVideoData, selectedCategory]
  );

  const openMedia = (type: 'photo' | 'video', item: any) => {
    const currentItems = type === 'photo' ? filteredEventPictures : filtertedEventVideo;
    const realIndex = currentItems.findIndex(i => i.id === item.id);

    if (realIndex !== -1) {
      setSelectedMedia({ type, item, index: realIndex });
      setIsModalOpen(true);
      setIsVideoPlaying(false);
    }
  };

  const closeMedia = () => {
    setSelectedMedia(null);
    setIsModalOpen(false);
    setIsVideoPlaying(false);
  };

  const navigateMedia = (direction: 'prev' | 'next') => {
    if (!selectedMedia) return;

    const currentItems = selectedMedia.type === 'photo' ? filteredEventPictures : filtertedEventVideo;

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
 
    setIsVideoPlaying(false);
  };

  const ThemedBadge = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <Badge
      className={cn(
        "bg-white/90 text-xs font-medium border shadow-sm transition-colors backdrop-blur-sm",
        className
      )}
      style={{ color: darkTextColor, borderColor: borderColor }}
    >
      {children}
    </Badge>
  );

  const { firstPart, lastWord, isSingleWord } = splitTitle(headerSection?.title || "Visual Portfolio");

  return (
    <div className="min-h-screen" style={{ backgroundColor: canvasColor }}>
      <header
        className="pt-24 md:pt-32 pb-16 md:pb-24 border-b"
        style={{ borderColor: borderColor, backgroundColor: 'white' }}
      >
        <div className="max-w-7xl mx-auto px-6 xl:px-8">
          <div className="text-center">
            <h1 className="text-6xl md:text-8xl font-dancing tracking-tight leading-tight mb-4" style={{ color: darkTextColor }}>
              {!isSingleWord ? (
                <>
                  <span className="font-sans" style={{ color: primaryColor }}>{firstPart}</span> {lastWord}
                </>
              ) : (
                headerSection?.title || "Visual Portfolio"
              )}
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-sans mb-12" style={{ color: lightAccentColor }}>
              {headerSection?.subtitle || "A curated collection of impactful moments, captured across our most prestigious events."}
            </p>
          </div>

          <div
            className="flex flex-wrap justify-center gap-2 p-3 rounded-xl shadow-lg mx-auto max-w-4xl"
            style={{ backgroundColor: canvasColor, border: `1px solid ${borderColor}` }}
          >
            {categoryData?.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.categoryTab || category.title || "")}
                className={cn(
                  'px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 shadow-none',
                  selectedCategory === (category.categoryTab || category.title)
                    ? 'shadow-md text-white'
                    : 'hover:bg-white'
                )}
                style={{
                  backgroundColor: selectedCategory === (category.categoryTab || category.title) ? primaryColor : 'transparent',
                  color: selectedCategory === (category.categoryTab || category.title) ? 'white' : darkTextColor,
                  border: `1px solid ${selectedCategory === (category.categoryTab || category.title) ? primaryColor : borderColor}`
                }}
              >
                {category.categoryTab || category.title}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 xl:px-8">
          <div className="flex justify-center mb-16">
            <div className={`flex border-b`} style={{ borderColor: borderColor }}>
              <button
                onClick={() => setActiveTab('photos')}
                className={cn(
                  `flex items-center gap-2 px-8 py-3 text-lg font-medium transition-all duration-200 border-b-2 text-nowrap`,
                  activeTab === 'photos'
                    ? 'border-transparent' 
                    : 'border-transparent'
                )}
                style={{
                  color: activeTab === 'photos' ? primaryColor : lightAccentColor,
                  borderColor: activeTab === 'photos' ? primaryColor : 'transparent',
                }}
              >
                <ImageIcon className="h-5 w-5" /> Photos ({filteredEventPictures.length})
              </button>
              <button
                onClick={() => setActiveTab('videos')}
                className={cn(
                  `flex items-center gap-2 px-8 py-3 text-lg font-medium transition-all duration-200 border-b-2 text-nowrap`,
                  activeTab === 'videos'
                    ? 'border-transparent'
                    : 'border-transparent'
                )}
                style={{
                  color: activeTab === 'videos' ? primaryColor : lightAccentColor,
                  borderColor: activeTab === 'videos' ? primaryColor : 'transparent',
                }}
              >
                <VideoIcon className="h-5 w-5" /> Videos ({filtertedEventVideo.length})
              </button>
            </div>
          </div>

          {activeTab === 'photos' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredEventPictures?.map((photo) => (
                <div
                  key={photo.id}
                  className="relative group cursor-pointer"
                  onClick={() => openMedia("photo", photo)}
                >
                  <Card
                    className="overflow-hidden p-0 border rounded-xl hover:shadow-xl transition-all duration-300"
                    style={{ borderColor: borderColor, backgroundColor: "white" }}
                  >
                    <div className="w-full h-56 sm:h-64 md:h-72 lg:h-60 relative overflow-hidden">
                      <Image
                        src={strapiUrl(photo.Image?.url || photo.image?.url) || "/logo.png"}
                        alt={mediaAlt(photo, "photo")}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <div className="w-full flex items-center justify-between gap-2">
                          <h3 className="text-white text-sm font-sans line-clamp-2 truncate">
                            {photo.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtertedEventVideo?.map((video) => (
                <Card
                  key={video.id}
                  className="group overflow-hidden p-0 border rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                  style={{ borderColor: borderColor, backgroundColor: 'white' }}
                  onClick={() => openMedia('video', video)}
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={strapiUrl(video.thumbnail?.url || video.Thumbnail?.url) || "/logo.png"}
                      alt={mediaAlt(video, "video")}
                      fill
                      sizes="(max-width: 768px) 80vw, 33vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all duration-300">
                      <div className="bg-white/90 rounded-full p-3 transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-6 w-6 fill-white" style={{ color: primaryColor }} />
                      </div>
                    </div>

                    <div className="absolute top-3 right-3">
                      <Badge className="bg-black/60 text-white text-xs">
                        {video.duration}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <ThemedBadge className="mb-2 bg-white/90">
                      {typeof video.category === 'string' ? video.category : (video.category?.categoryTab || video.category?.title)}
                    </ThemedBadge>
                    <h3 className="font-sans text-lg line-clamp-2" style={{ color: darkTextColor }}>
                      {video.title}
                    </h3>
                    <p className="text-sm mt-1" style={{ color: lightAccentColor }}>
                      {video.views} views
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-7xl w-full h-[95vh] p-0 bg-black/95 border-none object-contain">
          <div className="relative w-full h-full flex items-center justify-center">

            <Button
              variant="ghost"
              size="icon"
              className="absolute left-6 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20 rounded-full h-12 w-12"
              onClick={() => navigateMedia('prev')}
              style={{ color: primaryColor }}
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-6 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20 rounded-full h-12 w-12"
              onClick={() => navigateMedia('next')}
              style={{ color: primaryColor }}
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            {selectedMedia && (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 md:p-12 max-h-[95vh]">
                {selectedMedia.type === 'photo' ? (
                  <div className="relative max-w-full max-h-full flex items-center justify-center">
                    <img
                      src={strapiUrl(lightboxUrl(selectedMedia.item.Image || selectedMedia.item.image))}
                      alt={mediaAlt(selectedMedia.item, "photo")}
                      className="max-h-[85vh] max-w-full object-contain shadow-2xl rounded-lg"
                    />

                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/60 backdrop-blur-sm">
                      <div className="flex items-center justify-between text-white">
                        <div>
                          <Badge className="mb-1 bg-white/20 text-white border-none text-xs">
                            {typeof selectedMedia.item.category === 'string' 
                              ? selectedMedia.item.category 
                              : (selectedMedia.item.category?.categoryTab || selectedMedia.item.category?.title)}
                          </Badge>
                          <h3 className="text-xl font-sans">{selectedMedia.item.title}</h3>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-lg shadow-2xl">
                    <video
                      ref={videoRef}
                      controls
                      autoPlay
                      className="w-auto max-h-[90vh] object-fit rounded-lg"
                      src={`https://strapi.momentzevents.com.au${selectedMedia.item.video?.url || selectedMedia.item.Video?.url}`}
                      onPlay={() => setIsVideoPlaying(true)}
                      onPause={() => setIsVideoPlaying(false)}
                      onEnded={() => setIsVideoPlaying(false)}
                    >
                      Your browser does not support the video tag.
                    </video>

                    {!isVideoPlaying && (
                      <div
                        className="absolute inset-0 flex items-center justify-center z-10 bg-black/20 transition-opacity duration-500 cursor-pointer"
                        onClick={() => {
                          // play() returns a Promise — must be caught to avoid
                          // unhandled rejections when browser autoplay policy blocks it
                          videoRef.current?.play().catch(() => {
                            // Silently ignore; native controls let user manually retry
                          });
                        }}
                      >
                        <div className="bg-white/90 rounded-full p-6 transition-colors duration-300 hover:bg-white/100">
                          <Play className="h-10 w-10 fill-white" style={{ color: primaryColor }} />
                        </div>
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/60 backdrop-blur-sm z-20">
                      <div className="flex items-center justify-between text-white">
                        <div>
                          <Badge className="mb-1 bg-white/20 text-white border-none text-xs">
                            {typeof selectedMedia.item.category === 'string' 
                              ? selectedMedia.item.category 
                              : (selectedMedia.item.category?.categoryTab || selectedMedia.item.category?.title)}
                          </Badge>
                          <h3 className="text-xl font-sans">{selectedMedia.item.title}</h3>
                          <div className="flex items-center gap-4 text-white/80 text-sm">
                            <span>{selectedMedia.item.duration}</span>
                            <span>{selectedMedia.item.views.toLocaleString()} views</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <section className="py-20 border-t" style={{ backgroundColor: 'white', borderColor: borderColor }}>
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-dancing mb-6" style={{ color: darkTextColor }}>
            Ready to <span className="font-dancing" style={{ color: darkTextColor }}>Capture Your Story?</span>
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto font-sans" style={{ color: lightAccentColor }}>
            Our passion is turning moments into lasting, vivid memories. Contact us to discuss your photography and videography vision.
          </p>
          <Button
            onClick={() => router.push('/contact')}
            size="lg"
            className="text-white px-10 h-14 text-base font-sans transition-all duration-300 rounded-lg shadow-lg"
            style={{ backgroundColor: primaryColor, boxShadow: `0 8px 15px -3px ${primaryColor}40` }}
          >
            Inquire Now
          </Button>
        </div>
      </section>
    </div>
  );
};

export default GalleryClient;
