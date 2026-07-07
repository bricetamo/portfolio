import { Code2 } from "lucide-react";

const About = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <div className="px-8 py-4 grid grid-cols-2">
        <div className="text-base font-medium text-gray-400 py-4  w-7/12">
          <div className="text-base">
            <h3 className="text-3xl text-green-900">About Me</h3>
            <h4 className="text-3xl">Qui suis-je ?</h4>
          </div>
          <div className="py-4">
            <p className=" ">
              passionne par le developpement et le Design depuis 3 ans,
              <br />
              je combine expertise technique et sensibilite creative pour
              concevoir
              <br />
              des solutions digitales completes
            </p>
            <p className="pt-4">
              Mon approche allie la rigueur du code propre à l'élégance du
              design centré utilisateur. De la conception UI/UX au déploiement
              en production, je maîtrise l'ensemble de la chaîne de
              développement.
            </p>
            <p className="pt-4">
              Spécialisé en React, TypeScript et React Native, je crée des
              applications web et mobiles performantes, accessibles et
              visuellement impactantes. Chaque projet est une opportunité de
              repousser les limites du possible.
            </p>
          </div>
        </div>
        {/* <div className="bg-amber-400 grid grid-cols-2 items-center gap-2 ">
          <div className="w-48 h-48 border border-red-600 p-4 bg-red-600 rounded-2xl ">
            <Code2 size={16} className="w-5 h-5 rounded-sm bg-green-700" />
            <h2 className="text-xl text-white">Full stack</h2>
            <h4 className="text-gray-400">
              Frontend & Backend avec les dernières technologies
            </h4>
          </div>
          <div className="w-48 h-48 p-4 border border-red-600  bg-red-600 rounded-2xl ">
            <Code2 size={16} className="w-5 h-5 rounded-sm bg-green-700" />
            <h2 className="text-xl text-white">Full stack</h2>
            <h4 className="text-gray-400">
              Frontend & Backend avec les dernières technologies
            </h4>
          </div>
          <div className="w-48 h-48 p-4  border border-red-600  bg-red-600 rounded-2xl ">
            <Code2 size={16} className="w-5 h-5 rounded-sm bg-green-700" />
            <h2 className="text-xl text-white">Full stack</h2>
            <h4 className="text-gray-400">
              Frontend & Backend avec les dernières technologies
            </h4>
          </div>
          <div className="w-48 h-48 p-4  border border-red-600  bg-red-600 rounded-2xl ">
            <Code2 size={16} className="w-5 h-5 rounded-sm bg-green-700" />
            <h2 className="text-xl text-white">Full stack</h2>
            <h4 className="text-gray-400">
              Frontend & Backend avec les dernières technologies
            </h4>
          </div>
        </div> */}

        <div className="bg-amber-400 grid grid-cols-2 gap-4 p-4">
          <div className="w-full h-52 p-4 bg-red-600 rounded-2xl">
            <Code2 className="w-5 h-5 rounded-sm bg-green-700" />
            <h2 className="text-xl text-white">Full stack</h2>
            <h4 className="text-gray-400">
              Frontend & Backend avec les dernières technologies
            </h4>
          </div>

          <div className="w-full h-52 p-4 bg-red-600 rounded-2xl">
            <Code2 className="w-5 h-5 rounded-sm bg-green-700" />
            <h2 className="text-xl text-white">Full stack</h2>
            <h4 className="text-gray-400">
              Frontend & Backend avec les dernières technologies
            </h4>
          </div>

          <div className="w-full h-52 p-4 bg-red-600 rounded-2xl">
            <Code2 className="w-5 h-5 rounded-sm bg-green-700" />
            <h2 className="text-xl text-white">Full stack</h2>
            <h4 className="text-gray-400">
              Frontend & Backend avec les dernières technologies
            </h4>
          </div>

          <div className="w-full h-52 p-4 bg-red-600 rounded-2xl">
            <Code2 className="w-5 h-5 rounded-sm bg-green-700" />
            <h2 className="text-xl text-white">Full stack</h2>
            <h4 className="text-gray-400">
              Frontend & Backend avec les dernières technologies
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
