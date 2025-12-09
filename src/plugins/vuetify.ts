
import 'vuetify/styles';
import { createVuetify } from 'vuetify';

export default createVuetify({
  theme: {
    defaultTheme: 'myTheme',
    themes: {
      myTheme: {
        dark: false,
        colors: {
          primary: '#4d3491ff', 
          secondary: '#dea6e7ff', 
          background: '#FFFFFF',
          surface: '#FFFFFF',
          error: '#FF5252',
        },
      },
    },
  },
});
