import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { propertyData } from '../mock';

// Gallery entries may be a plain URL string or { src, caption }
const toImage = (img) => (typeof img === 'string' ? { src: img, caption: '' } : img);

const PhotoGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState('outside');

  const galleries = {
    outside: { title: 'Outside Views', images: propertyData.images.outsideViews.map(toImage) },
    living: { title: 'Living Areas', images: propertyData.images.livingRoom.map(toImage) },
    kitchen: { title: 'Kitchen & Dining', images: propertyData.images.kitchen.map(toImage) },
    bedrooms: { title: 'Master Bedroom', images: propertyData.images.bedrooms.map(toImage) },
    guest: { title: 'Guest Bedroom', images: propertyData.images.guestBedroom.map(toImage) }
  };

  const openLightbox = (image, index) => {
    setSelectedImage({ ...image, index, gallery: activeTab });
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    if (!selectedImage) return;
    const currentGallery = galleries[selectedImage.gallery].images;
    let newIndex = selectedImage.index + direction;
    
    if (newIndex < 0) newIndex = currentGallery.length - 1;
    if (newIndex >= currentGallery.length) newIndex = 0;
    
    setSelectedImage({
      ...currentGallery[newIndex],
      index: newIndex,
      gallery: selectedImage.gallery
    });
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Photo
            <span className="text-sky-600"> Gallery</span>
          </h2>
          <p className="text-lg text-slate-600">
            Explore stunning views and beautifully appointed interiors
          </p>
        </div>

        {/* Gallery Tabs */}
        <Tabs defaultValue="outside" className="max-w-7xl mx-auto" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 gap-2 bg-slate-100 p-2 rounded-xl mb-8 h-auto">
            <TabsTrigger value="outside" className="data-[state=active]:bg-sky-600 data-[state=active]:text-white">
              Outside Views
            </TabsTrigger>
            <TabsTrigger value="living" className="data-[state=active]:bg-sky-600 data-[state=active]:text-white">
              Living Room
            </TabsTrigger>
            <TabsTrigger value="kitchen" className="data-[state=active]:bg-sky-600 data-[state=active]:text-white">
              Kitchen
            </TabsTrigger>
            <TabsTrigger value="bedrooms" className="data-[state=active]:bg-sky-600 data-[state=active]:text-white">
              Master Bedroom
            </TabsTrigger>
            <TabsTrigger value="guest" className="data-[state=active]:bg-sky-600 data-[state=active]:text-white">
              Guest Bedroom
            </TabsTrigger>
          </TabsList>

          {Object.entries(galleries).map(([key, gallery]) => (
            <TabsContent key={key} value={key} className="mt-0">
              {gallery.images.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {gallery.images.map((image, index) => (
                    <Card 
                      key={index} 
                      className="overflow-hidden border-slate-200 hover:shadow-xl transition-all duration-300 group cursor-pointer"
                      onClick={() => openLightbox(image, index)}
                    >
                      <CardContent className="p-0 relative aspect-[4/3]">
                        <img 
                          src={image.src} 
                          alt={image.caption || `${gallery.title} ${index + 1}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors duration-300 flex items-center justify-center">
                          <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={32} />
                        </div>
                        {image.caption && (
                          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-900/80 to-transparent px-4 pt-8 pb-3">
                            <p className="text-white text-sm font-medium">{image.caption}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="border-2 border-dashed border-slate-300 bg-slate-50">
                  <CardContent className="p-12 text-center">
                    <p className="text-slate-500 text-lg">Photos coming soon</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-slate-900/95 z-50 flex items-center justify-center p-4">
          <Button
            onClick={closeLightbox}
            variant="ghost"
            className="absolute top-4 right-4 text-white hover:bg-white/10"
            size="icon"
          >
            <X size={32} />
          </Button>
          
          <Button
            onClick={() => navigateImage(-1)}
            variant="ghost"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
            size="icon"
          >
            <ChevronLeft size={48} />
          </Button>
          
          <Button
            onClick={() => navigateImage(1)}
            variant="ghost"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
            size="icon"
          >
            <ChevronRight size={48} />
          </Button>

          <figure className="flex flex-col items-center max-w-full max-h-full">
            <img 
              src={selectedImage.src} 
              alt={selectedImage.caption || 'Full size view'}
              className="max-w-full max-h-[85vh] object-contain"
            />
            {selectedImage.caption && (
              <figcaption className="text-white text-base mt-3 text-center">{selectedImage.caption}</figcaption>
            )}
          </figure>
        </div>
      )}
    </section>
  );
};

export default PhotoGallery;
