export default function Footer() {
  return (
    <footer className="bg-primary text-white py-4 mt-8">
      <div className="container mx-auto text-center px-4">
        <p className="text-sm">© {new Date().getFullYear()} Maya Tours. All rights reserved.</p>
      </div>
    </footer>
  );
}
