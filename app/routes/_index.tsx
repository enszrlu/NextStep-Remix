'use client';

import { useNextStep } from 'nextstepjs';
import { useEffect, useState } from 'react';

export default function Index() {
  const { startNextStep } = useNextStep();
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  const onClickHandler = (tourName: string) => {
    setIsBannerVisible(false);
    startNextStep(tourName);
  };

  return (
    <div className="min-h-screen bg-background text-foreground px-4">
      <main className="container mx-auto py-12 space-y-24">
        <section className="text-center space-y-6" id="hero-section">
          <h1 className="text-5xl font-bold">
            <span className="underline decoration-wavy decoration-orange-400 font-bold underline-offset-[12px]">
              NextStep
            </span>{' '}
            {''} <br /> <br />
            <p className="text-xl max-w-2xl mx-auto font-normal">
              A lightweight onboarding library for Next.js and React applications. <br />
              Create engaging, interactive product tours with ease.
            </p>
          </h1>

          <div className="space-y-4">
            <button onClick={() => onClickHandler('firsttour')}>
              Start NextStep Demo
            </button>
            <div>
              <a href="https://buymeacoffee.com/enszrlu">
                <button
                  className="bg-yellow-400 text-gray-800 hover:bg-yellow-300 transition-colors"
                >
                  Buy Me a Coffee
                </button>
              </a>
            </div>
          </div>
        </section>

        <section className="text-center" id="tour1-step1">
          <h2 className="text-3xl font-semibold mb-6">Get Started</h2>
          <div id="tour1-step3" className="dummy-card">
            <h3>Install NextStep</h3>
            <p>Add NextStep to your project with your preferred package manager</p>
          </div>
        </section>

        <section className="text-center w-fit mx-auto px-3 md:px-12" id="tour1-step2">
          <h2 className="text-3xl font-semibold mb-6">Built with</h2>
          <div className="flex justify-center space-x-8">
            <div className="flex flex-col items-center">
              <span>React</span>
            </div>
            <div className="flex flex-col items-center">
              <span>Next.js</span>
            </div>
            <div className="flex flex-col items-center">
              <span>Framer Motion</span>
            </div>
          </div>
        </section>

        <section className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6 text-center">Quick Start Guide</h2>
          <ol className="list-decimal pl-6 space-y-4">
            <li>Install NextStep in your project using npm, yarn, or pnpm.</li>
            <li>
              Wrap your app with the NextStepProvider:
              <div id="tour1-step4" className="dummy-code-block">
                <pre>{`<NextStepProvider>...</NextStepProvider>`}</pre>
              </div>
            </li>
            <li id="tour1-step5">
              Define your steps:
              <div className="dummy-code-block">
                <pre>{`const steps = [{ tour: 'firsttour', steps: [...] }];`}</pre>
              </div>
            </li>
            <li id="tour1-step6">
              Add id attributes to your HTML elements to target them in your steps.
            </li>
            <li id="tour1-step7">
              Use NextStep hook to control the tour from your components.
            </li>
          </ol>
        </section>

        {/* Long Dummy Content Section */}
        <section className="max-w-3xl mx-auto" id="tour1-step10">
          <h2 className="text-3xl font-semibold mb-6 text-center">Long Dummy Content</h2>
          <div className="space-y-4">
            {Array.from({ length: 10 }, (_, index) => (
              <p key={index} className="text-lg">
                This is a long dummy content paragraph. It is meant to simulate a realistic
                amount of text that might be found in a typical application. You can replace
                this with actual content later. This paragraph is number {index + 1}. Lorem
                ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore
                eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
