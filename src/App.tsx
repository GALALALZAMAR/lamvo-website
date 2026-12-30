import { useState } from 'react';
import { AboutAndFeatures } from './components/AboutAndFeatures';
import { FooterAndModals, type ModalType } from './components/FooterAndModals';
import { GiftsAgencySection } from './components/GiftsAgencySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScreenshotsGallery } from './components/ScreenshotsGallery';
import { WhyLamvoAndFaq } from './components/WhyLamvoAndFaq';

export default function App() {
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-royal-canvas text-white overflow-x-clip"
    >
      <Navbar onDownloadPlaceholder={() => setActiveModal('download')} />

      <main>
        <HeroSection
          onDownloadPlaceholder={() => setActiveModal('download')}
          onOpenScreenshot={(id) => setLightboxId(id)}
        />

        <AboutAndFeatures onOpenScreenshot={(id) => setLightboxId(id)} />

        <GiftsAgencySection
          onDownloadPlaceholder={() => setActiveModal('download')}
          onOpenScreenshot={(id) => setLightboxId(id)}
        />

        <ScreenshotsGallery
          activeLightboxId={lightboxId}
          onOpenLightbox={(id) => setLightboxId(id)}
          onCloseLightbox={() => setLightboxId(null)}
        />

        <WhyLamvoAndFaq
          onDownloadPlaceholder={() => setActiveModal('download')}
        />
      </main>

      <FooterAndModals
        activeModal={activeModal}
        onOpenModal={(modal) => setActiveModal(modal)}
        onCloseModal={() => setActiveModal(null)}
      />
    </div>
  );
}
