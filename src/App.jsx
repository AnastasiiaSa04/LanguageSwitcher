import './App.css';
import LanguageProvider from './languageContext/LanguageProvider';
import MainComponent from './MainComponent';

function App() {
  return (
    <LanguageProvider>
      <MainComponent />
    </LanguageProvider>
  );
}

export default App;