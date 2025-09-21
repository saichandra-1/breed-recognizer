# 🐃 Buffalo Breed Identifier

A React Native mobile application that uses computer vision and machine learning to identify different breeds of buffalo from photos. The app allows users to take photos or select images from their gallery and get detailed information about the buffalo breed including characteristics, milk yield, and origin.

## ✨ Features

- **📷 Camera Integration**: Take photos directly using the device camera
- **🖼️ Gallery Selection**: Choose existing photos from the device gallery
- **🤖 AI-Powered Recognition**: Deep learning model integration for breed identification
- **📊 Detailed Results**: Comprehensive breed information including:
  - Breed name and confidence level
  - Detailed description and characteristics
  - Milk yield information
  - Origin and geographical information
  - Key features and traits
- **🎨 Modern UI**: Clean, intuitive interface with smooth animations
- **⚡ Fast Processing**: Optimized image processing and API calls
- **🔄 Error Handling**: Robust error handling with fallback mechanisms

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd buffalo-breed-identifier
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on device/simulator**
   - For iOS: `npm run ios` or scan QR code with Expo Go app
   - For Android: `npm run android` or scan QR code with Expo Go app
   - For Web: `npm run web`

## 🔧 Configuration

### Backend API Setup

1. **Update API Configuration**
   Edit `app/config/api.ts` and replace the placeholder URL with your actual backend API:
   ```typescript
   export const API_CONFIG = {
     BASE_URL: 'https://your-backend-api.com', // Replace with your API URL
     // ... other config
   };
   ```

2. **Backend API Requirements**
   Your backend should accept POST requests with the following format:
   ```typescript
   // Request
   FormData {
     image: File // Image file
   }
   
   // Response
   {
     breed: string,
     confidence: number,
     details: string,
     features?: string[],
     milkYield?: string,
     origin?: string
   }
   ```

### Development Mode

The app currently runs in development mode with mock data. To enable real API calls:

1. Set `useMockData: false` in `app/index.tsx`:
   ```typescript
   const result = await processImage(imageUri, false); // Change to false
   ```

2. Ensure your backend API is running and accessible.

## 📱 Usage

1. **Launch the App**: Open the app on your device or simulator
2. **Take/Select Photo**: 
   - Tap "Take Photo" to capture a new image
   - Tap "Choose from Gallery" to select an existing photo
3. **View Results**: The app will analyze the image and display:
   - Identified breed name
   - Confidence percentage
   - Detailed breed information
   - Key characteristics and features
4. **Try Again**: Use the "Try Another Photo" button to analyze more images

## 🏗️ Project Structure

```
app/
├── components/          # Reusable UI components
├── config/             # Configuration files
│   └── api.ts         # API configuration and mock data
├── utils/              # Utility functions
│   └── imageProcessor.ts # Image processing and API calls
├── index.tsx           # Main screen (camera/gallery selection)
├── result.tsx          # Results display screen
└── _layout.tsx         # App layout configuration
```

## 🛠️ Technologies Used

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **TypeScript**: Type-safe JavaScript
- **Expo Image Picker**: Camera and gallery integration
- **Expo Router**: File-based routing
- **React Native Safe Area Context**: Safe area handling

## 🔮 Future Enhancements

- [ ] Real-time camera preview with breed detection
- [ ] Offline mode with local model inference
- [ ] Breed comparison feature
- [ ] History of analyzed images
- [ ] Social sharing capabilities
- [ ] Multiple language support
- [ ] Advanced filtering and search
- [ ] User authentication and cloud sync

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Buffalo breed data and information
- React Native and Expo communities
- Open source machine learning models and datasets

## 📞 Support

If you encounter any issues or have questions, please:
1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

---

**Note**: This app is designed for educational and research purposes. The accuracy of breed identification depends on the quality of the machine learning model and training data.