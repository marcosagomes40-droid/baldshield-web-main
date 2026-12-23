import React from 'react';
import {
  Route,
  Routes,
  BrowserRouter as Router,
  Navigate
} from 'react-router-dom';

import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import BenefitsPage from './pages/BenefitsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import SuccessPage from './pages/SuccessPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import PreLaunchPage from './pages/PreLaunchPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import BlogPostBambooCharcoal from './pages/BlogPostBambooCharcoal.jsx';
import BlogPostScalpRisk from './pages/BlogPostScalpRisk.jsx';
import BlogPostDiaZero from './pages/BlogPostDiaZero.jsx';
import BlogPostCarecaBrilha from './pages/BlogPostCarecaBrilha.jsx';
import BlogPostRotinaHomensCarecas from '@/pages/blog/BlogPostRotinaHomensCarecas.jsx';
import BlogPostScalpDefenseSystem from '@/pages/blog/BlogPostScalpDefenseSystem.jsx';
import BlogPostCarecaBrilhaNaCamera from "@/pages/blog/BlogPostCarecaBrilhaNaCamera.jsx";
import BlogPostLimpezaCouroCabeludo from "@/pages/blog/BlogPostLimpezaCouroCabeludo.jsx";
import BlogPostHidratacaoCouroCabeludo from "@/pages/blog/BlogPostHidratacaoCouroCabeludo.jsx";
import BlogPostProtecaoCouroCabeludo from "@/pages/blog/BlogPostProtecaoCouroCabeludo";
import BlogPostOleosidadeCouroCabeludo from "@/pages/blog/BlogPostOleosidadeCouroCabeludo";
import BlogPostCouroCabeludoSensivel from "@/pages/blog/BlogPostCouroCabeludoSensivel";
import BlogPostComoRasparCabeca from "./pages/blog/BlogPostComoRasparCabeca";
import BlogPostSkincareCareca from "@/pages/blog/BlogPostSkincareCareca";
import BlogPostCouroCabeludoExposto from "@/pages/blog/BlogPostCouroCabeludoExposto";
import BlogPostAcidoHialuronico from "@/pages/blog/BlogPostAcidoHialuronico";
import BlogPostBoneCouroCabeludo from "@/pages/blog/BlogPostBoneCouroCabeludo";
import BlogPostQuantosBrasileiros from "@/pages/blog/BlogPostQuantosBrasileiros";
import BlogPostCoceiraCouroCabeludo from "@/pages/blog/BlogPostCoceiraCouroCabeludo";
import BlogPostExposedScalpCare from "@/pages/blog/BlogPostExposedScalpCare";
import BlogPostOutubroRosa from "@/pages/blog/BlogPostOutubroRosa";
import BlogPostComoEscolherProdutos from "./pages/blog/BlogPostComoEscolherProdutos";
import BlogPostReaplicacaoProtetorSolar from "./pages/blog/BlogPostReaplicacaoProtetorSolar";
import BlogPostNovembroAzul2026 from "@/pages/blog/BlogPostNovembroAzul2026";
import BlogPostBaldShieldNossaHistoria from "@/pages/blog/BlogPostBaldShieldNossaHistoria";
import BlogPostHealthyAging from "@/pages/blog/BlogPostHealthyAging";
import BlogPostDezembroLaranja from "@/pages/blog/BlogPostDezembroLaranja";
import BlogPostSummerVacation from "@/pages/blog/BlogPostSummerVacation";
import BlogPostProtetorSolarCareca from "@/pages/blog/BlogPostProtetorSolarCareca";
import { Toaster } from '@/components/ui/toaster';
import { CartProvider } from '@/hooks/useCart.jsx';
import WhatsAppButton from "./components/WhatsAppButton";
import EmbaixadorPage from './pages/EmbaixadorPage.jsx';
import CosmetiquePage from '@/pages/CosmetiquePage.jsx';
import CleanLanding from "./pages/CleanLanding";
import HydrateLanding from "./pages/HydrateLanding";
import ProtectLanding from "./pages/ProtectLanding";
import CleanProductPage from "./pages/CleanProductPage";
import HydrateProductPage from "./pages/HydrateProductPage";
import DefenseProductPage from "./pages/DefenseProductPage";
import MatteLanding from "./pages/MatteLanding";

function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Landing Pages */}
          <Route path="/defense" element={<ProtectLanding />} />
          <Route
            path="/protect"
            element={<Navigate to="/defense" replace />}
          />

          <Route path="/hydrate" element={<HydrateLanding />} />
          <Route path="/clean" element={<CleanLanding />} />
          <Route path="/matte" element={<MatteLanding />} />

          {/* Páginas principais */}
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/clean" element={<CleanProductPage />} />
          <Route path="/products/hydrate" element={<HydrateProductPage />} />
          <Route path="/products/defense" element={<DefenseProductPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/benefits" element={<BenefitsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/embaixador" element={<EmbaixadorPage />} />
          <Route
            path="/pre-launch"
            element={<Navigate to="/" replace />}
          />
          <Route path="/cosmetique" element={<CosmetiquePage />} />

          {/* Blog */}
          <Route path="/blog" element={<BlogPage />} />



          <Route
            path="/blog/o-segredo-do-carvao-de-bambu"
            element={<BlogPostBambooCharcoal />}
          />

          <Route
            path="/blog/risco-invisivel-no-couro-cabeludo"
            element={<BlogPostScalpRisk />}
          />

          <Route
            path="/blog/dia-zero-careca-confianca"
            element={<BlogPostDiaZero />}
          />

          <Route
            path="/blog/por-que-a-careca-brilha"
            element={<BlogPostCarecaBrilha />}
          />

          <Route
            path="/blog/rotina-ideal-para-homens-carecas"
            element={<BlogPostRotinaHomensCarecas />}
          />

          <Route
            path="/blog/o-que-e-scalp-defense-system"
            element={<BlogPostScalpDefenseSystem />}
          />

          <Route
            path="/blog/por-que-minha-careca-brilha-na-camera"
            element={<BlogPostCarecaBrilhaNaCamera />}
          />

          <Route
            path="/blog/por-que-homens-carecas-deveriam-limpar-o-couro-cabeludo"
            element={<BlogPostLimpezaCouroCabeludo />}
          />

          <Route
            path="/blog/por-que-homens-carecas-deveriam-hidratar-o-couro-cabeludo"
            element={<BlogPostHidratacaoCouroCabeludo />}
          />

          <Route
            path="/blog/por-que-homens-carecas-deveriam-proteger-o-couro-cabeludo"
            element={<BlogPostProtecaoCouroCabeludo />}
          />

          <Route
            path="/blog/por-que-minha-careca-fica-oleosa-tao-rapido"
            element={<BlogPostOleosidadeCouroCabeludo />}
          />

          <Route
            path="/blog/couro-cabeludo-sensivel-por-que-ele-pode-ficar-irritado"
            element={<BlogPostCouroCabeludoSensivel />}
          />

          <Route
            path="/blog/como-raspar-a-cabeca-corretamente"
            element={<BlogPostComoRasparCabeca />}
          />

          <Route
            path="/blog/skincare-para-careca-couro-cabeludo-exposto"
            element={<BlogPostSkincareCareca />}
          />

          <Route
            path="/blog/couro-cabeludo-exposto-skincare-scalp-care"
            element={<BlogPostCouroCabeludoExposto />}
          />

          <Route
            path="/blog/protetor-solar-careca-couro-cabeludo"
            element={<BlogPostProtetorSolarCareca />}
          />
          
          <Route
          path="/blog/acido-hialuronico-couro-cabeludo-exposto"
          element={<BlogPostAcidoHialuronico />}
          />

          <Route
          path="/blog/bone-protege-ou-prejudica-couro-cabeludo-exposto"
          element={<BlogPostBoneCouroCabeludo />}
          />

          <Route
            path="/blog/quantos-brasileiros-vivem-com-pouco-ou-nenhum-cabelo"
            element={<BlogPostQuantosBrasileiros />}
          />

          <Route
            path="/blog/coceira-couro-cabeludo-exposto"
            element={<BlogPostCoceiraCouroCabeludo />}
          />
          
          <Route
            path="/blog/exposed-scalp-care-couro-cabeludo-exposto"
            element={<BlogPostExposedScalpCare />}
          />

          <Route
            path="/blog/outubro-rosa-cuidado-couro-cabeludo"
            element={<BlogPostOutubroRosa />}
          />
          <Route
            path="/blog/como-escolher-produtos-couro-cabeludo-exposto"
            element={<BlogPostComoEscolherProdutos />}
          />

          <Route
            path="/blog/como-reaplicar-protetor-solar-na-careca"
            element={<BlogPostReaplicacaoProtetorSolar />}
          />
          
          <Route
            path="/blog/novembro-azul-coragem-cuidar-saude"
            element={<BlogPostNovembroAzul2026 />}
          />

          <Route
          path="/blog/baldshield-nossa-historia-finalmente-ser-visto"
          element={<BlogPostBaldShieldNossaHistoria />}
          />

          <Route
            path="/blog/envelhecimento-couro-cabeludo-healthy-aging"
            element={<BlogPostHealthyAging />}
          />

          <Route
            path="/blog/dezembro-laranja-protecao-couro-cabeludo"
            element={<BlogPostDezembroLaranja />}
          />

          <Route
            path="/blog/o-cuidado-nao-tira-ferias"
            element={<BlogPostSummerVacation />}
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="min-h-screen bg-black flex items-center justify-center px-4">
                <div className="text-center">
                  <h1
                    className="text-6xl font-bold text-primary mb-4"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    404
                  </h1>

                  <p className="text-xl text-secondary mb-8">
                    Page not found
                  </p>

                  <a
                    href="/"
                    className="text-primary hover:text-primary/80 underline"
                  >
                    Back to home
                  </a>
                </div>
              </div>
            }
          />
        </Routes>

        <WhatsAppButton />
        <Toaster />
      </Router>
    </CartProvider>
  );
}

export default App;