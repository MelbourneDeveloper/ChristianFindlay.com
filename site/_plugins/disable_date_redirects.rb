module DisableDateRedirectsPlugin
  class Generator < Jekyll::Generator
    safe true
    priority :highest

    def generate(site)
      # Process all posts and pages to modify their redirect_from front matter
      site.posts.docs.each do |post|
        process_redirects(post)
      end
      
      site.pages.each do |page|
        process_redirects(page)
      end
    end

    def process_redirects(document)
      # Skip if no redirect_from in front matter
      return unless document.data['redirect_from']
      
      # Convert single redirect to array if needed
      redirects = if document.data['redirect_from'].is_a?(String)
                    [document.data['redirect_from']]
                  else
                    document.data['redirect_from']
                  end
      
      # Filter out date-based redirects
      date_pattern = %r{^/\d{4}/\d{2}(?:/\d{2})?}
      filtered_redirects = redirects.reject { |r| r =~ date_pattern }
      
      if filtered_redirects.empty?
        document.data.delete('redirect_from')
      else
        document.data['redirect_from'] = filtered_redirects
      end
    end
  end
end 