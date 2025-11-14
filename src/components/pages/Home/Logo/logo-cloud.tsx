import {InfiniteSlider} from '@/components/ui/infinite-slider';

import {cn} from '@/lib/utils';
import Image from 'next/image';

type Logo = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type LogoCloudProps = React.ComponentProps<'div'> & {
  logos: Logo[];
};

export function LogoCloud({className, logos, ...props}: LogoCloudProps) {
  return (
    <div
      {...props}
      className={cn(
        'overflow-hidden max-w-5xl py-4 mt-16 mb-10 [mask-image:linear-gradient(to_right,transparent,black,transparent)]',
        className
      )}>
      <InfiniteSlider gap={42} speed={40} speedOnHover={25}>
        {logos.map((logo) => (
          <Image
            alt={logo.alt}
            className="pointer-events-none h-4 select-none md:h-5 dark:brightness-0 dark:invert"
            key={`logo-${logo.alt}`}
            loading="lazy"
            src={logo.src}
            height={40}
            width={160}
          />
        ))}
      </InfiniteSlider>
    </div>
  );
}
