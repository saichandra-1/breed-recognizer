import { API_CONFIG, getRandomMockBreed, getBreedDetails } from '../config/api';

export interface BreedResult {
  breed: string;
  confidence: number;
  details: string;
  features?: string[];
  milkYield?: string;
  origin?: string;
}

export interface ApiResponse {
  success: boolean;
  data?: BreedResult;
  error?: string;
}

/**
 * Process image through backend API
 */
export const processImageWithAPI = async (imageUri: string): Promise<ApiResponse> => {
  try {
    const formData = new FormData();
    formData.append('image', {
      uri: imageUri,
      type: 'image/jpeg',
      name: 'buffalo_image.jpg',
    } as any);

    const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PREDICT}`, {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: API_CONFIG.REQUEST_TIMEOUT,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    
    return {
      success: true,
      data: {
        breed: result.breed || 'Unknown Breed',
        confidence: result.confidence || 0,
        details: result.details || 'No additional details available',
        features: result.features || [],
        milkYield: result.milkYield || '',
        origin: result.origin || '',
      }
    };
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
  }
};

/**
 * Get mock data for development/testing
 */
export const getMockBreedData = (): BreedResult => {
  const mockBreed = getRandomMockBreed();
  const confidence = Math.random() * 20 + 75; // Random confidence between 75-95%
  
  return {
    breed: mockBreed.name,
    confidence: parseFloat(confidence.toFixed(1)),
    details: mockBreed.description,
    features: mockBreed.features,
    milkYield: mockBreed.milkYield,
    origin: mockBreed.origin,
  };
};

/**
 * Validate image format
 */
export const validateImageFormat = (uri: string): boolean => {
  const extension = uri.split('.').pop()?.toLowerCase();
  return ['jpg', 'jpeg', 'png'].includes(extension || '');
};

/**
 * Get image dimensions (placeholder - would need additional library for actual implementation)
 */
export const getImageDimensions = async (uri: string): Promise<{ width: number; height: number }> => {
  // This is a placeholder - in a real implementation, you'd use a library like react-native-image-size
  return { width: 1024, height: 1024 };
};

/**
 * Check if image meets size requirements
 */
export const validateImageSize = async (uri: string): Promise<boolean> => {
  try {
    const dimensions = await getImageDimensions(uri);
    return dimensions.width >= 100 && dimensions.height >= 100;
  } catch (error) {
    console.error('Error validating image size:', error);
    return true; // Allow if validation fails
  }
};

/**
 * Process image with fallback to mock data
 */
export const processImage = async (imageUri: string, useMockData: boolean = false): Promise<BreedResult> => {
  // Validate image format
  if (!validateImageFormat(imageUri)) {
    throw new Error('Invalid image format. Please use JPG, JPEG, or PNG images.');
  }

  // Validate image size
  const isValidSize = await validateImageSize(imageUri);
  if (!isValidSize) {
    throw new Error('Image is too small. Please use a higher resolution image.');
  }

  if (useMockData) {
    return getMockBreedData();
  }

  // Try API first, fallback to mock data
  const apiResult = await processImageWithAPI(imageUri);
  
  if (apiResult.success && apiResult.data) {
    return apiResult.data;
  } else {
    console.warn('API failed, using mock data:', apiResult.error);
    return getMockBreedData();
  }
};
