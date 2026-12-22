import { videoCompletoRule } from './video-completo.ts';
import { RuleTester } from 'oxlint/plugins-dev';

const tester = new RuleTester({
  languageOptions: { parserOptions: { lang: 'tsx' } }
});

tester.run('profills/video-completo', videoCompletoRule, {
  valid: [
    "<video controls preload='metadata' poster={video.poster} src={video.src} width={video.width} height={video.height} />",
    "<video autoPlay muted loop preload='metadata' poster='/videos/a.webp' width={1920} height={450} />",
    "<video autoPlay={false} poster='/videos/a.webp' width={1920} height={450} />",
    '<video {...props} />'
  ],
  invalid: [
    {
      code: "<video ref={ref} loop muted preload='metadata' poster='/videos/a.webp' />",
      errors: [{ messageId: 'semDimensao' }]
    },
    {
      code: "<video controls poster='/videos/a.webp' width={1920} />",
      errors: [{ messageId: 'semDimensao' }]
    },
    {
      code: "<video controls src='/videos/a.mp4' width={1920} height={450} />",
      errors: [{ messageId: 'semPoster' }]
    },
    {
      code: "<video autoPlay muted poster='/videos/a.webp' width={1920} height={450} />",
      errors: [{ messageId: 'autoplaySemPreload' }]
    },
    {
      code: "<video src='/videos/a.mp4' autoPlay loop muted playsInline width={1920} height={450} />",
      errors: [{ messageId: 'semPoster' }, { messageId: 'autoplaySemPreload' }]
    }
  ]
});
