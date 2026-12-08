
const { createClient } = require('@supabase/supabase-js');
const { randomUUID } = require('crypto');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const bucketName = process.env.SUPABASE_STORAGE_BUCKET;

if (!supabaseUrl || !supabaseServiceKey || !bucketName) {
  throw new Error('Supabase Storage environment variables are missing.');
}

const supabase = createClient(
  supabaseUrl,
  supabaseServiceKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  }
);

const uploadProfilePhoto = async (file) => {
  const extension = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp'
  }[file.mimetype];

  if (!extension) {
    throw new Error('Only JPEG, PNG, and WebP images are allowed.');
  }

  const filePath = `profiles/${randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(bucketName)
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      cacheControl: '3600',
      upsert: false
    });

  if (error) {
    throw new Error(`Profile photo upload failed: ${error.message}`);
  }

  const { data } = supabase.storage
    .from(bucketName)
    .getPublicUrl(filePath);

  return {
    path: filePath,
    publicUrl: data.publicUrl
  };
};

module.exports = {
  uploadProfilePhoto
};
