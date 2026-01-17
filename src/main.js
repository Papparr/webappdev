import { initEmailJS } from '/src/utils/config.js';
import App from '/src/components/App.js';

// Initialize EmailJS when the app loads
initEmailJS();

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
