import Image from 'next/image';
import { useRouter } from 'next/router';

export default function Header() {
  const router = useRouter();

  const changeLanguage = (lng) => {
    router.push(router.pathname, router.asPath, { locale: lng });
  };

  return (
    <header className="flex justify-between items-center p-4 bg-black text-white">
      <h1 className="text-2xl font-bold">Meu Portfólio</h1>
      <div className="flex space-x-4">
        <button
          onClick={() => changeLanguage('pt')}
          className="transition transform hover:scale-125 hover:rotate-6 duration-200"
        >
          <Image src="/flags/br.png" alt="Português" width={40} height={40} />
        </button>
        <button
          onClick={() => changeLanguage('en')}
          className="transition transform hover:scale-125 hover:rotate-6 duration-200"
        >
          <Image src="/flags/us.png" alt="English" width={40} height={40} />
        </button>
        <button
          onClick={() => changeLanguage('fr')}
          className="transition transform hover:scale-125 hover:rotate-6 duration-200"
        >
          <Image src="/flags/fr.png" alt="Français" width={40} height={40} />
        </button>
      </div>
    </header>
  );
}
