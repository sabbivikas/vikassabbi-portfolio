import React from 'react';
import ResumeSection from '@/components/sections/ResumeSection';

const L: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="prose-link">
    {children}
  </a>
);

const Bio = () => {
  return (
    <div className="space-y-6 text-foreground">
      <p>i'm just a guy who builds things that have soul.</p>

      <p>
        things that tell stories, spark emotion, and make people pause, even for a moment, to
        remember what really matters.
      </p>

      <p>
        i started <L href="https://chatrasahaya.org">chatrasahaya</L> in 2020, a nonprofit built on
        the idea that our generation can build for good. i still run it.
      </p>

      <p>
        right now i'm a member of product staff at sincerely studios (a16z speedrun sr003),
        building <L href="https://apps.apple.com/us/app/srsly-in-your-corner/id6767045551">srsly</L>, an agentic companion that lives in your
        messages and actually follows
        through on the things you care about.
      </p>

      <p>
        i'm a founder in residence at <L href="https://founders.inc">founders, inc</L>.
      </p>

      <p>
        the thing i'm most proud of is{' '}
        <L href="https://apps.apple.com/us/app/dino-initiative/id6763940737">dino initiative</L>, a
        project i'm building to create a personal intelligence. something warm, friendly, and alive,
        like the world sanrio built with hello kitty, my melody, kuromi, and cinnamoroll. it's on ios.
      </p>

      <p>
        i also built <L href="https://www.tryducky.app/">ducky</L>, a new social layer for desktop.
        you send a friend a message and instead of another boring notification, a duck flies across
        their screen and delivers it. encrypted in transit, deleted after delivery, and you get a
        confirmation when the duck lands.
      </p>

      <p>
        i also made <L href="https://namiandfriends.netlify.app">nami and friends</L>, a desktop pet
        app with animated pets that live on your screen. it's named after my dog, nami.
      </p>

      <p>
        i also built <L href="https://csusimulator.com">csu simulator</L>, an unofficial cleveland
        state university simulator.
      </p>

      <p>
        other things i've made: <L href="https://apps.apple.com/us/app/aura-emotional-companion/id6752574726">aura</L>,
        an emotional companion on ios.{' '}
        <L href="https://hire-ai.ai.studio">hireai</L>, a
        real-time ai interviewer that runs live technical and behavioral interviews.{' '}
        <L href="https://orgresearch.lovable.app">org research</L>, a research assistant for
        understanding companies deeply.{' '}
        <L href="https://vihari.earth">vihari.earth</L>, a quiet story platform where one frame
        sparks a thousand imaginations.{' '}
        <L href="https://ammamma.online">ammamma.online</L>, a tribute to the wisdom of grandmothers.{' '}
        <L href="https://tryguidy.com">guidy</L>, a simple interface for your screens that helps you
        learn tools and navigate between screens. and a{' '}
        <L href="https://tip-calculator.replit.app/">tip calculator</L> i built the night
        friends struggled to split a bill and sold to a restaurant the next morning.
      </p>

      <p>
        i write too. <L href="https://www.amazon.in/Twinkle-Stories-1-Vikas-Sabbi/dp/935565085X">twinkle stories</L>{' '}
        was written to bring imagination back to bedtime.{' '}
        <L href="https://thetalesofnani.com">the tales of nani: beyond the screens</L> follows a
        modern grandma helping her screen-addicted grandkids rediscover presence, connection, and
        family. i also write on <L href="https://vikassabbi.substack.com/">substack</L>.
      </p>

      <p>
        before all this: ai product engineer at ride the next wave, where i built markos, a
        voice-first ai conversational wise man that helps men navigate major life transitions. ai
        product engineer at woz (yc w25), founder in residence at the residency sf, and associate
        technical engineer at ibm.
      </p>

      <p>
        at betteryou, i started as an intern during my final semester. that turned into a full-time
        role where sean created the position for me because he liked my work. betteryou was my
        first company after coming to the us, so it will always be special to me. i love the product
        and the problem they are trying to solve.
      </p>

      <p>
        i studied a master's in computer and information sciences at cleveland state university, and
        computer science before that at sathyabama institute of science &amp; technology in chennai.
      </p>

      <p>
        some people wrote about the work:{' '}
        <L href="https://www.csuohio.edu/news/student-success-story-vikas-sabbi-connects-people-nostalgia-comfort">csu newsroom</L>,{' '}
        <L href="https://engagedscholarship.csuohio.edu/stu_pub/5/">engaged scholarship</L>,{' '}
        <L href="https://csu-cauldron.com/2023/02/05/book-written-by-csu-student-vikas-sabbi-is-available-in-campus-library/">the cauldron</L>,{' '}
        <L href="https://archive.storycorps.org/interviews/jessica-kohen-and-vikas-sabbi/">storycorps</L>, and{' '}
        <L href="https://hackernoon.com/i-created-a-website-that-lets-you-send-a-love-letter-to-the-world">hacker noon</L>.
      </p>

      <p>
        i come from a software engineering background, but the work lives at the intersection of
        storytelling, technology, and human connection. my goal isn't to follow trends. it's to build
        things that matter.
      </p>

      <p>
        my favourite belief is vasudhaiva kutumbakam. the world is one family. 🌍
      </p>

      <ResumeSection />

      <p>
        p.s. if you want to talk, just{' '}
        <L href="https://mail.google.com/mail/?view=cm&fs=1&to=sabbi.vikas@gmail.com">email me</L>. i
        read everything.
      </p>
    </div>
  );
};

export default Bio;
