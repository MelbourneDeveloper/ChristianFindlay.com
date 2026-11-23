module Jekyll
  # Filter out date-based URLs from the sitemap
  Jekyll::Hooks.register :site, :post_write do |site|
    # Define a regex pattern for date-based URLs
    date_pattern = /\/\d{4}\/\d{2}\/\d{2}\//
    
    if File.exist?(site.dest + '/sitemap.xml')
      # Read the sitemap
      sitemap = File.read(site.dest + '/sitemap.xml')
      
      # Find all date-based URL entries
      entries_to_remove = []
      sitemap.scan(/<url>\s*<loc>.*?<\/loc>.*?<\/url>/m) do |entry|
        entries_to_remove << entry if entry =~ date_pattern
      end
      
      # Remove each date-based entry
      entries_to_remove.each do |entry|
        sitemap.gsub!(entry, '')
      end
      
      # Clean up any empty lines created by the removal
      sitemap.gsub!(/\n+/, "\n")
      
      # Write back the modified sitemap
      File.write(site.dest + '/sitemap.xml', sitemap)
    end
  end
end 