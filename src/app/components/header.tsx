import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-primary text-white py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-4">
        <div className="flex items-center gap-4">
          <img
            src="/assets/cloned/images/himachal-tourism-logo.webp"
            alt="Himachal Tourism"
            className="h-12 w-auto object-contain"
          />
          <h1 className="text-3xl font-bold">
            <Link href="/" className="hover:underline">Maya Tours</Link>
          </h1>
        </div>
        <nav>
          <ul className="flex space-x-4">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/about" className="hover:underline">About</Link></li>
            {/* Treks dropdown */}
            <li className="relative group">
              <Link href="/treks" className="hover:underline">Treks</Link>
              <ul className="absolute left-0 mt-2 w-72 bg-white text-black rounded shadow-lg hidden group-hover:block z-20">
                {/* Shimla */}
                <li className="px-4 py-2 font-semibold border-b">Shimla</li>
                <li className="px-4 py-1"><Link href="/treks/churdhar-trek" className="hover:underline">Churdhar trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/buran-pass-trek" className="hover:underline">Buran pass trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/rupin-pass-trek" className="hover:underline">Rupin pass trek</Link></li>
                {/* Kinnaur */}
                <li className="px-4 py-2 font-semibold border-b">Kinnaur</li>
                <li className="px-4 py-1"><Link href="/treks/yulla-kanda-trek" className="hover:underline">Yulla kanda trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/kinnaur-kailash-trek" className="hover:underline">Kinnaur Kailash trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/bhabha-pin-pass-trek" className="hover:underline">Bhabha pin pass trek</Link></li>
                {/* Spiti */}
                <li className="px-4 py-2 font-semibold border-b">Spiti</li>
                <li className="px-4 py-1"><Link href="/treks/parang-la-trek" className="hover:underline">Parang‑la trek</Link></li>
                {/* Kullu‑Manali */}
                <li className="px-4 py-2 font-semibold border-b">Kullu‑Manali</li>
                <li className="px-4 py-1"><Link href="/treks/beas-kund-trek" className="hover:underline">Beas Kund trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/bhrigu-lake-trek" className="hover:underline">Bhrigu lake trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/lambhri-pass-trek" className="hover:underline">lambhri pass trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/bijli-mahadev-to-malana-chanderkhani-pass-trek" className="hover:underline">Bijli Mahadev to Malana (Chanderkhani pass)</Link></li>
                <li className="px-4 py-1"><Link href="/treks/pin-parvati-pass-trek" className="hover:underline">Pin Parvati pass trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/shreekhand-mahadev-kailash" className="hover:underline">Shreekhand Mahadev Kailash</Link></li>
                <li className="px-4 py-1"><Link href="/treks/dev-ropa-trek" className="hover:underline">Dev Ropa trek</Link></li>
                {/* Chamba */}
                <li className="px-4 py-2 font-semibold border-b">Chamba</li>
                <li className="px-4 py-1"><Link href="/treks/manimahesh-trek" className="hover:underline">Manimahesh trek</Link></li>
                {/* Dharamshala / Dhauladhar */}
                <li className="px-4 py-2 font-semibold border-b">Dharamshala / Dhauladhar</li>
                <li className="px-4 py-1"><Link href="/treks/triund-trek" className="hover:underline">Triund trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/kareri-lake-trek" className="hover:underline">Kareri lake trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/indrahar-pass-trek" className="hover:underline">Indra Har pass trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/seven-lakes-with-indrahar-pass" className="hover:underline">Seven lakes with Indrahar pass</Link></li>
                <li className="px-4 py-1"><Link href="/treks/jalsu-pass-trek" className="hover:underline">Jalsu pass trek</Link></li>
                {/* Lahul */}
                <li className="px-4 py-2 font-semibold border-b">Lahul</li>
                <li className="px-4 py-1"><Link href="/treks/kang-la-pass-trek" className="hover:underline">Kang‑la pass trek</Link></li>
                <li className="px-4 py-1"><Link href="/treks/ghepan-lake-trek" className="hover:underline">Ghepan lake trek</Link></li>
              </ul>
            </li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
