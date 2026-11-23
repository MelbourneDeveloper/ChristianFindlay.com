module Jekyll
  class DateDirCleaner < Jekyll::Generator
    safe true
    priority :lowest

    def generate(site)
      # Store information for our post_write hook
      @site = site
    end

    # Use post_write hook to clean up after site generation
    Jekyll::Hooks.register :site, :post_write do |site|
      # Define year patterns to match 4-digit years: 2020, 2021, etc.
      year_pattern = /^\/?\d{4}$/
      
      # Get all directories and filter for year matches
      Dir.chdir(site.dest) do
        Dir.glob('*').select { |f| File.directory?(f) && f =~ year_pattern }.each do |year_dir|
          puts "Removing year directory: #{year_dir}"
          FileUtils.rm_rf(year_dir)
        end
      end
    end
  end
end 