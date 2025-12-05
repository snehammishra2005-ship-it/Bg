document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('fileInput');
    const preview = document.getElementById('preview');
    
    // ✅ Your Remove.bg key (50 calls/month FREE)
    const API_KEY = '18UteWWuWHFxtYLR2bsmXm6q';
    
    fileInput.addEventListener('change', handleImageUpload);
    
    async function handleImageUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        // ✅ REMOVED BLOCKING CHECK - your key works!
        if (file.size > 5 * 1024 * 1024) {
            alert('📏 Image too large (<5MB)');
            return;
        }
        
        // Show original
        preview.src = URL.createObjectURL(file);
        preview.style.display = 'block';
        
        try {
            console.log('🖼️ Removing background...');
            const processedImage = await removeBackground(file);
            preview.src = processedImage;
            console.log('✅ Background removed!');
        } catch (error) {
            console.error('❌ FULL ERROR:', error);
            console.error('Status:', error.status);
            console.error('Response:', error.response);
            alert(`❌ Failed: ${error.message}\n\nCheck F12 Console (Detailed logs)`);
        }
    }
    
    async function removeBackground(imageFile) {
        const formData = new FormData();
        formData.append('image_file', imageFile);
        formData.append('size', 'auto');
        
        console.log('📤 Sending to Remove.bg API...');
        
        const response = await fetch('https://api.remove.bg/v1.0/removebg', {
            method: 'POST',
            headers: {
                'X-Api-Key': API_KEY
            },
            body: formData
        });
        
        console.log('📥 Response status:', response.status);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ API ERROR:', errorText);
            throw new Error(`API ${response.status}: ${errorText.slice(0, 200)}`);
        }
        
        const blob = await response.blob();
        console.log('✅ Blob received:', blob.size, 'bytes');
        return URL.createObjectURL(blob);
    }
});
