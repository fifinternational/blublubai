// Utility functions untuk logo management di Supabase Storage

export interface LogoUploadResult {
  success: boolean;
  logoUrl?: string;
  error?: string;
}

export interface LogoDeleteResult {
  success: boolean;
  error?: string;
}

/**
 * Upload logo perusahaan ke Supabase Storage
 * @param file File gambar (PNG/JPG/WebP)
 * @param symbol Symbol saham (contoh: BBCA.JK)
 * @returns Promise<LogoUploadResult>
 */
export async function uploadLogo(file: File, symbol: string): Promise<LogoUploadResult> {
  try {
    // Validasi file type
    if (!file.type.startsWith('image/')) {
      return { success: false, error: 'File must be an image' };
    }

    // Validasi file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      return { success: false, error: 'File too large (max 2MB)' };
    }

    // Validasi symbol
    if (!symbol || symbol.trim() === '') {
      return { success: false, error: 'Symbol is required' };
    }

    // Pastikan symbol menggunakan format yang benar
    const normalizedSymbol = symbol.toUpperCase().includes('.JK') ? symbol.toUpperCase() : `${symbol.toUpperCase()}.JK`;
    
    // Generate filename
    const fileExtension = file.type.split('/')[1];
    const fileName = `${normalizedSymbol}.${fileExtension}`;

    // Simulasi upload ke Supabase Storage
    // Dalam implementasi nyata, ini akan menggunakan Supabase client
    console.log(`Uploading logo for ${normalizedSymbol}:`, fileName);
    
    // Simulasi delay upload
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Generate mock public URL
    const mockLogoUrl = `https://mock-supabase-storage.company-logos/${fileName}`;
    
    return { 
      success: true, 
      logoUrl: mockLogoUrl 
    };

  } catch (error) {
    console.error('Error uploading logo:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Upload failed' 
    };
  }
}

/**
 * Hapus logo perusahaan dari Supabase Storage
 * @param symbol Symbol saham (contoh: BBCA.JK)
 * @returns Promise<LogoDeleteResult>
 */
export async function deleteLogo(symbol: string): Promise<LogoDeleteResult> {
  try {
    if (!symbol || symbol.trim() === '') {
      return { success: false, error: 'Symbol is required' };
    }

    // Normalisasi symbol
    const normalizedSymbol = symbol.toUpperCase().includes('.JK') ? symbol.toUpperCase() : `${symbol.toUpperCase()}.JK`;
    
    // Simulasi hapus dari Supabase Storage
    console.log(`Deleting logo for ${normalizedSymbol}`);
    
    // Simulasi delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return { success: true };

  } catch (error) {
    console.error('Error deleting logo:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Delete failed' 
    };
  }
}

/**
 * Dapatkan URL logo perusahaan
 * @param symbol Symbol saham (contoh: BBCA.JK)
 * @returns Public URL atau default placeholder
 */
export function getLogoUrl(symbol: string): string {
  if (!symbol || symbol.trim() === '') {
    return '';
  }

  // Normalisasi symbol
  const normalizedSymbol = symbol.toUpperCase().includes('.JK') ? symbol.toUpperCase() : `${symbol.toUpperCase()}.JK`;
  
  // Mock URL - dalam implementasi nyata, ini akan mengambil dari Supabase Storage
  const mockUrls: Record<string, string> = {
    'BRIS.JK': 'https://logo.clearbit.com/bsi.co.id',
    'BBRI.JK': 'https://logo.clearbit.com/bri.co.id',
    'BBCA.JK': 'https://logo.clearbit.com/bca.co.id',
    'TLKM.JK': 'https://logo.clearbit.com/telkom.co.id',
    'GOTO.JK': 'https://logo.clearbit.com/gojek.com',
    'INDF.JK': 'https://logo.clearbit.com/indofood.com',
    'ICBP.JK': 'https://logo.clearbit.com/indofoodcbp.com',
    'KLBF.JK': 'https://logo.clearbit.com/kalbe.co.id',
    'UNVR.JK': 'https://logo.clearbit.com/unilever.com',
    'ASII.JK': 'https://logo.clearbit.com/astra.co.id',
  };
  
  return mockUrls[normalizedSymbol] || '';
}

/**
 * Validasi file gambar untuk upload
 * @param file File yang akan divalidasi
 * @returns Object dengan hasil validasi
 */
export function validateImageFile(file: File): { isValid: boolean; error?: string } {
  // Validasi type
  const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    return { 
      isValid: false, 
      error: 'Invalid file type. Allowed: PNG, JPG, JPEG, WebP' 
    };
  }

  // Validasi size
  const maxSize = 2 * 1024 * 1024; // 2MB
  if (file.size > maxSize) {
    return { 
      isValid: false, 
      error: 'File too large. Maximum size: 2MB' 
    };
  }

  // Validasi nama file
  if (file.name.length > 100) {
    return { 
      isValid: false, 
      error: 'Filename too long' 
    };
  }

  return { isValid: true };
}

/**
 * Generate placeholder logo URL untuk fallback
 * @param symbol Symbol saham
 * @param size Ukuran logo (default: 64)
 * @returns URL placeholder logo
 */
export function getPlaceholderLogo(symbol: string, size: number = 64): string {
  const initials = symbol.substring(0, 2).toUpperCase();
  const colors = ['teal', 'blue', 'green', 'purple', 'orange', 'red'];
  const colorIndex = symbol.charCodeAt(0) % colors.length;
  const color = colors[colorIndex];
  
  return `https://ui-avatars.com/api/?name=${initials}&size=${size}&background=${color}&color=fff&bold=true&rounded=true`;
}

/**
 * Batch upload multiple logos
 * @param files Array dari {file: File, symbol: string}
 * @returns Promise<Array<LogoUploadResult>>
 */
export async function uploadMultipleLogos(
  files: Array<{ file: File; symbol: string }>
): Promise<LogoUploadResult[]> {
  const results: LogoUploadResult[] = [];
  
  for (const { file, symbol } of files) {
    const result = await uploadLogo(file, symbol);
    results.push(result);
    
    // Delay antar upload untuk menghindari rate limit
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  
  return results;
}
