require 'fileutils'

Jekyll::Hooks.register :site, :post_write do |site|
  puts "Running date directories cleanup..."
  
  # Get the site destination directory
  dest_dir = site.dest
  
  # Define patterns for directories to remove
  year_pattern = /^\d{4}$/
  
  # Find and remove year directories
  Dir.glob(File.join(dest_dir, "*")).each do |path|
    if File.directory?(path) && File.basename(path) =~ year_pattern
      puts "Removing date directory: #{path}"
      FileUtils.rm_rf(path)
    end
  end

  # Also clean up the sitemap
  sitemap_path = File.join(dest_dir, 'sitemap.xml')
  if File.exist?(sitemap_path)
    puts "Cleaning date-based URLs from sitemap..."
    
    # Read the sitemap content
    sitemap_content = File.read(sitemap_path)
    
    # Define a pattern for date-based URLs in the sitemap
    date_url_pattern = %r{<url>\s*<loc>[^<]*?/\d{4}/\d{2}(?:/\d{2})?(?:/[^/]+)?/[^<]*</loc>.*?</url>}m
    
    # Remove matched entries
    cleaned_content = sitemap_content.gsub(date_url_pattern, '')
    
    # Write back the cleaned sitemap
    File.write(sitemap_path, cleaned_content)
    
    puts "Sitemap cleaned."
  end
  
  puts "Date directories cleanup complete."
end 