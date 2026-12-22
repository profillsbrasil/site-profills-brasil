import { imageComCaixaRule } from './image-com-caixa.ts';
import { RuleTester } from 'oxlint/plugins-dev';

const tester = new RuleTester({
  languageOptions: { parserOptions: { lang: 'tsx' } }
});

const imp = "import Image from 'next/image';\n";
const erro = { messageId: 'semCaixa' };

tester.run('profills/image-com-caixa', imageComCaixaRule, {
  valid: [
    `${imp}<Image src={a} alt='' className='max-h-64 w-full object-contain' />`,
    `${imp}<Image src={a} alt='' className='h-40 w-auto object-contain md:h-48' />`,
    `${imp}<Image src={a} alt='' className='h-[22px] max-h-8 w-auto' />`,
    `${imp}<Image src={a} alt='' className={classe} />`,
    "<img src={a} alt='' className='max-h-64 w-auto' />"
  ],
  invalid: [
    {
      code: `${imp}<Image src={a} alt='' className='mx-auto max-h-64 w-auto object-contain' />`,
      errors: [erro]
    },
    {
      code: `${imp}<Image src={a} alt='' className={cn('max-h-[320px] w-auto', extra)} />`,
      errors: [erro]
    },
    {
      code: `${imp}<Image src={a} alt='' className={cn('h-auto w-auto', alto ? 'max-h-48' : 'max-h-44')} />`,
      errors: [erro]
    }
  ]
});
