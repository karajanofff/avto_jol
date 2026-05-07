# road-rules-graphics-platform

## Premium jańalanıw

RoadMind CG - kompyuter grafikası arqalı jol háreketi qaǵıydaların úyretiwshi premium avtomobil oqıw simulyatorı. Platforma qara reńli digital panel, shıyshe tárizli kartalar, elektr kók jarıq effektleri, SVG jol belgileri hám Canvas simulyaciya sahnaları menen jańalandı.

## Joybar maqseti

Platforma paydalanıwshıǵa sabaq oqıw, jol belgilerin úyreniw, simulyaciya orınlaw, test tapsırıw hám nátiyjelerin baqlaw múmkinshiligin beredi. Admin panel arqalı sabaqlar, belgiler hám test sorawları basqarıladı.

## Texnologiyalar

- Next.js App Router, React, TypeScript
- Tailwind CSS hám shadcn/ui uslubındaǵı komponentler
- Framer Motion, Lucide React, Recharts
- Prisma ORM hám SQLite
- Zod validaciya, bcryptjs arqalı paroldi hash qılıw
- HTML Canvas API hám semantikalıq SVG jol belgileri

## Iske túsiriw

```bash
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

Mánzil:

```text
http://localhost:3001
```

## Admin kirisiw maǵlıwmatı

```text
email: admin@example.com
password: admin12345
```

## Qorǵaw waqtında kórsetiw

1. Bas bet: premium avtomobil simulyatorı kórinisi.
2. Simulyaciya: svetofor, kesilispe, zebra hám belgi jaylastırıw mashıǵı.
3. Jol belgileri: SVG belgiler katalogı hám tolıq maǵlıwmat sahifaları.
4. Test hám Nátiyjeler: test, ball hám analitika grafigi.
5. Admin panel: sabaq, belgi hám soraw basqarıw.
