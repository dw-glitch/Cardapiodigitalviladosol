import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menuData } from './data/menuData';
import logo from '../assets/logo.png';
import pixQRCode from '../assets/pix-qrcode.jpeg';


// Menu Item Component
const MenuItem = ({ item, index }) => {
  return (
    <motion.div
      className="menu-item"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ scale: 1.02 }}
    >
      <h3 className="menu-item-name">{item.name}</h3>
      <div className="menu-item-price">
        <span className="price-currency">R$</span>
        {item.price},00
      </div>
    </motion.div>
  );
};


// Menu Section Component
const MenuSection = ({ category, data, isActive }) => {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          className="menu-section"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <div className="section-header">
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="section-icon">{data.icon}</span>
              {data.title}
            </motion.h2>
          </div>
          <div className="menu-items-grid">
            {data.items.map((item, index) => (
              <MenuItem key={`${category}-${index}`} item={item} index={index} />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};


// Navigation Tabs Component
const NavTabs = ({ categories, activeCategory, setActiveCategory }) => {
  return (
    <motion.nav 
      className="nav-tabs"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      {categories.map((category) => (
        <motion.button
          key={category}
          className={`nav-tab ${activeCategory === category ? 'active' : ''}`}
          onClick={() => setActiveCategory(category)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {menuData[category].icon}
        </motion.button>
      ))}
    </motion.nav>
  );
};


// Background Decoration Component
const BackgroundDecoration = () => {
  return (
    <div className="bg-decoration">
      <motion.div 
        className="leaf leaf-1"
        initial={{ opacity: 0, rotate: 0 }}
        animate={{ opacity: 0.1, rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        🍃
      </motion.div>
      <motion.div 
        className="leaf leaf-2"
        initial={{ opacity: 0, rotate: 0 }}
        animate={{ opacity: 0.1, rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        🌿
      </motion.div>
      <motion.span 
        className="palm-bg"
        initial={{ opacity: 0, rotate: 0 }}
        animate={{ opacity: 0.15, rotate: -360 }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      >
        🌴
      </motion.span>
    </div>
  );
};


// Header Component
const Header = ({ logo }) => {
  return (
    <motion.header 
      className="header"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="logo-container">
        <img src={logo} alt="Pousada Vila do Sol" className="logo-image" />
      </div>
    </motion.header>
  );
};


// Simple Footer with Observation
const Footer = ({ onNavigate }) => {
  return (
    <motion.footer 
      className="footer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
    >
      <div className="observation-box">
        <p className="observation">
          ⚠️ <strong>Observação:</strong> Restaurante terceirizado. O pagamento deve ser feito antecipadamente.
        </p>
      </div>
      
      <motion.button
        className="info-button"
        onClick={() => onNavigate('info')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ℹ️ Informações & Pagamento
      </motion.button>
    </motion.footer>
  );
};


// Info Page Component
const InfoPage = ({ onBack, logo, pixQRCode }) => {
  const phoneNumber = "5581997858968";
  const pixKey = phoneNumber;
  const pixName = "Joseane pereira de melo";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Ola%2C%20gostaria%20de%20fazer%20um%20pedido`;

  return (
    <motion.div 
      className="info-page"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <BackgroundDecoration />
      
      <motion.header 
        className="info-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <img src={logo} alt="Pousada Vila do Sol" className="info-logo" />
        <h1>Informações & Pagamento</h1>
      </motion.header>

      <div className="info-content">
        <motion.section 
          className="info-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="section-icon">📱</div>
          <h2>Faça seu Pedido</h2>
          <p>Clique no botão abaixo para fazer seu pedido via WhatsApp</p>
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="whatsapp-btn-large"
          >
            💬 Pedir pelo WhatsApp
          </a>
        </motion.section>

        <motion.section 
          className="info-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="section-icon">💳</div>
          <h2>Pagamento via Pix</h2>
          <p>Transferência imediata para sua comodidade</p>
          
          <div className="pix-details">
            <div className="pix-item">
              <span className="pix-label">Chave Pix</span>
              <span className="pix-value">{pixKey}</span>
            </div>
            <div className="pix-item">
              <span className="pix-label">Nome</span>
              <span className="pix-value">{pixName}</span>
            </div>
          </div>
        </motion.section>

        <motion.section 
          className="info-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="section-icon">📷</div>
          <h2>QR Code Pix</h2>
          <p>Escaneie o código para pagar</p>
          <div className="qrcode-container">
            <img src={pixQRCode} alt="QR Code Pix" className="qrcode-image" />
          </div>
        </motion.section>

        <motion.section 
          className="info-section delivery-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="section-icon">🛵</div>
          <h2>Entrega</h2>
          <p>Taxa de entrega varia por localização. Consulte ao fazer seu pedido.</p>
        </motion.section>
      </div>

      <motion.button
        className="back-btn"
        onClick={onBack}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Voltar ao Cardápio
      </motion.button>
    </motion.div>
  );
};


// Main App Component
function App() {
  const [activeCategory, setActiveCategory] = useState('executivos');
  const [currentPage, setCurrentPage] = useState('menu');
  const categories = Object.keys(menuData);

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {currentPage === 'menu' ? (
          <motion.div 
            className="page-transition"
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Header logo={logo} />
            <NavTabs 
              categories={categories}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
            />
            <main className="menu-content">
              {categories.map((category) => (
                <MenuSection
                  key={category}
                  category={category}
                  data={menuData[category]}
                  isActive={activeCategory === category}
                />
              ))}
            </main>
            <Footer onNavigate={setCurrentPage} />
          </motion.div>
        ) : (
          <InfoPage 
            key="info" 
            onBack={() => setCurrentPage('menu')} 
            logo={logo}
            pixQRCode={pixQRCode}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
