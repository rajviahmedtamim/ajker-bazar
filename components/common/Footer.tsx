// src/components/common/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
        <p>
          &copy; {new Date().getFullYear()} Ajker-Bazar. Released under the MIT License.
        </p>
        <div className="mt-4 md:mt-0 md:flex md:justify-end space-y-2 md:space-y-0 md:space-x-4">
          {/* Example social media links */}
          <a href="#" className="block md:inline hover:text-green-500">
            Facebook
          </a>
          <a href="#" className="block md:inline hover:text-green-500">
            Twitter
          </a>
          <a href="#" className="block md:inline hover:text-green-500">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
