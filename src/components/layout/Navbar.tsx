import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between py-8 px-8 lg:px-16 bg-transparent z-50 relative">
      <div className="flex items-center">
        <Link href="/" className="text-body-lg font-normal text-bone-white tracking-normal">
          House On Arts
        </Link>
      </div>
      
      <div className="hidden md:flex items-center space-x-[15px]">
        <Link href="#house" className="text-caption font-normal uppercase text-bone-white hover:text-gunmetal-blue transition-colors">
          House
        </Link>
        <Link href="#philosophy" className="text-caption font-normal uppercase text-bone-white hover:text-gunmetal-blue transition-colors">
          Philosophy
        </Link>
        <Link href="#difference" className="text-caption font-normal uppercase text-bone-white hover:text-gunmetal-blue transition-colors">
          Difference
        </Link>
        <Link href="#experience" className="text-caption font-normal uppercase text-bone-white hover:text-gunmetal-blue transition-colors">
          Experience
        </Link>
        <Button className="rounded-[5px]">Contact</Button>
      </div>
    </nav>
  );
}
