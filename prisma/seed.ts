import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding ANK Editorial database...')

  // Users
  const adminHash = await bcrypt.hash('admin123', 12)
  const editorHash = await bcrypt.hash('editor123', 12)
  const memberHash = await bcrypt.hash('member123', 12)

  const admin = await prisma.user.upsert({
    where: { email: 'editor@ank.com' },
    update: {},
    create: {
      email: 'editor@ank.com',
      name: 'Isabelle Laurent',
      passwordHash: adminHash,
      role: 'ADMIN',
      bio: 'Editor-in-Chief at ANK Editorial. Obsessed with quiet luxury, emerging designers, and the perfect trench coat.',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    },
  })

  const editor = await prisma.user.upsert({
    where: { email: 'style@ank.com' },
    update: {},
    create: {
      email: 'style@ank.com',
      name: 'Margot Chen',
      passwordHash: editorHash,
      role: 'EDITOR',
      bio: 'Style Director. Former Bazaar. Believes fashion is the ultimate form of self-expression.',
      avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    },
  })

  const member = await prisma.user.upsert({
    where: { email: 'member@example.com' },
    update: {},
    create: {
      email: 'member@example.com',
      name: 'Sophie Williams',
      passwordHash: memberHash,
      role: 'MEMBER',
    },
  })

  console.log('✓ Users created')

  // Products
  const products = await Promise.all([
    prisma.product.upsert({
      where: { id: 'prod_001' },
      update: {},
      create: {
        id: 'prod_001',
        name: 'The Marlow Blazer',
        brand: 'The Row',
        price: 2850,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=600&q=80',
        imageAlt: 'Ivory structured blazer on a model',
        affiliateUrl: 'https://www.therow.com',
        retailer: 'The Row',
        category: 'CLOTHING',
        tags: JSON.stringify(['blazer', 'workwear', 'quiet luxury', 'investment piece']),
        isNew: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_002' },
      update: {},
      create: {
        id: 'prod_002',
        name: 'Loulou Mini Bag',
        brand: 'Saint Laurent',
        price: 1450,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
        imageAlt: 'Black quilted leather mini bag',
        affiliateUrl: 'https://www.ysl.com',
        retailer: 'Net-A-Porter',
        category: 'BAGS',
        tags: JSON.stringify(['mini bag', 'evening', 'classic', 'YSL']),
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_003' },
      update: {},
      create: {
        id: 'prod_003',
        name: 'Silk Slip Dress',
        brand: 'Reformation',
        price: 278,
        originalPrice: 398,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
        imageAlt: 'Champagne silk slip dress',
        affiliateUrl: 'https://www.thereformation.com',
        retailer: 'Reformation',
        category: 'CLOTHING',
        tags: JSON.stringify(['slip dress', 'satin', 'evening', 'sustainable']),
        isSale: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_004' },
      update: {},
      create: {
        id: 'prod_004',
        name: 'Topstitched Leather Mules',
        brand: 'Bottega Veneta',
        price: 620,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80',
        imageAlt: 'Intrecciato leather mules in caramel',
        affiliateUrl: 'https://www.bottegaveneta.com',
        retailer: 'Bottega Veneta',
        category: 'SHOES',
        tags: JSON.stringify(['mules', 'leather', 'summer', 'woven']),
        isNew: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_005' },
      update: {},
      create: {
        id: 'prod_005',
        name: 'No.5 Eau de Parfum 50ml',
        brand: 'Chanel',
        price: 120,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80',
        imageAlt: 'Chanel No.5 perfume bottle on marble',
        affiliateUrl: 'https://www.chanel.com',
        retailer: 'Selfridges',
        category: 'FRAGRANCE',
        tags: JSON.stringify(['fragrance', 'classic', 'floral', 'chanel']),
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_006' },
      update: {},
      create: {
        id: 'prod_006',
        name: 'Cashmere Turtleneck',
        brand: 'Loro Piana',
        price: 1200,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
        imageAlt: 'Camel cashmere turtleneck sweater',
        affiliateUrl: 'https://www.loropiana.com',
        retailer: 'Loro Piana',
        category: 'CLOTHING',
        tags: JSON.stringify(['cashmere', 'knitwear', 'investment', 'autumn']),
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_007' },
      update: {},
      create: {
        id: 'prod_007',
        name: 'Diamond Eternity Ring',
        brand: 'Mejuri',
        price: 890,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
        imageAlt: 'Gold diamond eternity ring on hand',
        affiliateUrl: 'https://www.mejuri.com',
        retailer: 'Mejuri',
        category: 'JEWELLERY',
        tags: JSON.stringify(['ring', 'diamond', 'gold', 'stacking', 'everyday']),
        isNew: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_008' },
      update: {},
      create: {
        id: 'prod_008',
        name: 'Lip Comfort Oil',
        brand: 'Clarins',
        price: 28,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2b18?w=600&q=80',
        imageAlt: 'Clarins lip oil in coral shade',
        affiliateUrl: 'https://www.clarins.co.uk',
        retailer: 'Space NK',
        category: 'BEAUTY',
        tags: JSON.stringify(['lip', 'gloss', 'natural', 'bestseller']),
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_009' },
      update: {},
      create: {
        id: 'prod_009',
        name: 'Wide-Leg Trousers',
        brand: 'Toteme',
        price: 395,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
        imageAlt: 'Cream wide leg tailored trousers',
        affiliateUrl: 'https://toteme-studio.com',
        retailer: 'Toteme',
        category: 'CLOTHING',
        tags: JSON.stringify(['trousers', 'tailored', 'wide-leg', 'minimalist']),
        isNew: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_010' },
      update: {},
      create: {
        id: 'prod_010',
        name: 'Cailloue Sunglasses',
        brand: 'Celine',
        price: 370,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80',
        imageAlt: 'Oversized square sunglasses in tortoiseshell',
        affiliateUrl: 'https://www.celine.com',
        retailer: 'Celine',
        category: 'ACCESSORIES',
        tags: JSON.stringify(['sunglasses', 'oversized', 'summer', 'cat-eye']),
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_011' },
      update: {},
      create: {
        id: 'prod_011',
        name: 'Double Face Wool Coat',
        brand: 'Max Mara',
        price: 2490,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e4?w=600&q=80',
        imageAlt: 'Camel double face wool coat on model',
        affiliateUrl: 'https://www.maxmara.com',
        retailer: 'Max Mara',
        category: 'CLOTHING',
        tags: JSON.stringify(['coat', 'investment', 'camel', 'autumn', 'winter']),
      },
    }),
    prisma.product.upsert({
      where: { id: 'prod_012' },
      update: {},
      create: {
        id: 'prod_012',
        name: 'Skin Tint SPF 30',
        brand: 'Charlotte Tilbury',
        price: 42,
        currency: 'GBP',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
        imageAlt: 'Charlotte Tilbury skin tint bottle',
        affiliateUrl: 'https://www.charlottetilbury.com',
        retailer: 'Charlotte Tilbury',
        category: 'BEAUTY',
        tags: JSON.stringify(['foundation', 'spf', 'skin tint', 'natural']),
        isNew: true,
      },
    }),
  ])

  console.log('✓ Products created')

  // Articles
  const articles = await Promise.all([
    prisma.article.upsert({
      where: { slug: 'quiet-luxury-is-here-to-stay' },
      update: {},
      create: {
        title: 'Quiet Luxury Is Here to Stay — And We\'re Completely Here For It',
        slug: 'quiet-luxury-is-here-to-stay',
        excerpt: 'Forget logomania. The most powerful statement you can make right now is understated excellence. We explore why old money aesthetics have captured a generation.',
        content: `The fashion landscape has shifted. Dramatically. In an era saturated with maximalism and logo-heavy pieces designed for the algorithm, something quietly revolutionary is happening: women are choosing restraint.

## The Shift Toward Substance

Quiet luxury — the art of investing in impeccably crafted, logo-free pieces that whisper rather than shout — has moved from Pinterest board to mainstream consciousness. But unlike every trend that came before it, this one isn't going anywhere.

"It's not a trend," says stylist Olivia Palmes. "It's a philosophy. When you invest in a perfectly cut cashmere coat or a beautifully constructed bag that will last twenty years, you're not buying into a moment — you're buying out of moments entirely."

The numbers bear this out. Searches for "quiet luxury" and "old money aesthetic" have risen by over 400% in the past eighteen months. Brands like The Row, Loro Piana, and Toteme — long beloved by those in the know — have seen waitlists stretch into months.

## What It Actually Means

At its core, quiet luxury is about quality over quantity. It's the £2,000 cashmere turtleneck you'll wear for the next decade over ten fast-fashion pieces you'll discard by spring. It's construction, fabric, and fit elevated above branding.

The palette is telling: cream, camel, ivory, chocolate, navy, black. The fabrics: cashmere, silk, fine wool, butter-soft leather. The silhouettes: tailored, considered, effortlessly precise.

There's also a democratic undercurrent to the movement that gets overlooked in the conversation. Quiet luxury isn't exclusively about price point — it's about curation. A charity shop cashmere in perfect condition carries the same energy as a new one from Loro Piana. It's the eye that matters.

## The Brands Leading the Conversation

**The Row** remains the spiritual home of the movement. Founded by Mary-Kate and Ashley Olsen in 2006, the label has always operated on its own frequency — refusing trend cycles in favour of architectural precision and the finest fabrics on earth.

**Toteme** has made quiet luxury accessible to a new generation. The Stockholm-based brand's tailored trousers and silk scarves have become the building blocks of countless capsule wardrobes.

**Brunello Cucinelli** elevates the concept further still, weaving philosophy into every piece. The Italian menswear-inflected label treats cashmere as art.

## How to Build Your Quiet Luxury Wardrobe

The approach is simple: buy less, choose well. Start with the classics. A perfectly fitting blazer in ivory or camel. Wide-leg trousers in a neutral. A cashmere knit in a muted tone. Ballet flats or clean leather loafers.

Then add one investment piece that transcends seasons: a leather bag from a storied house, a watch worth inheriting, a coat that will define your winter for years.

The rest — the personality, the edge, the unexpected — comes from how you wear it.

*Quiet luxury isn't about disappearing. It's about knowing exactly who you are without needing to explain it.*`,
        coverImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80',
        coverAlt: 'Woman in camel coat walking down cobblestone street',
        category: 'STYLE',
        tags: JSON.stringify(['quiet luxury', 'fashion trends', 'investment dressing', 'The Row', 'cashmere']),
        status: 'PUBLISHED',
        isMembersOnly: false,
        readTime: 6,
        publishedAt: new Date('2024-11-15'),
        authorId: admin.id,
      },
    }),
    prisma.article.upsert({
      where: { slug: 'skin-barrier-everything-you-need-to-know' },
      update: {},
      create: {
        title: 'The Skin Barrier: Everything You\'ve Heard Is True (And Then Some)',
        slug: 'skin-barrier-everything-you-need-to-know',
        excerpt: 'Your skin\'s protective layer is the foundation of every glowing complexion you\'ve ever coveted. Here\'s how to protect, repair, and strengthen it — with advice from the dermatologists who wrote the book on the subject.',
        content: `If you've spent any time in the beauty space recently, you've heard it. Skin barrier. Skin barrier. Skin barrier. But beyond the buzzword, what does it actually mean — and more importantly, why should you care?

## Understanding Your Skin's First Line of Defence

The skin barrier, or stratum corneum, is the outermost layer of your skin. Think of it as a brick wall: skin cells (the bricks) held together by lipids — ceramides, fatty acids, and cholesterol (the mortar). When this structure is intact, it keeps moisture in and environmental aggressors out.

When it's compromised? The results are unmistakable: tightness, flakiness, sensitivity, redness, breakouts, and an overall dullness that no amount of illuminator can fix.

"I see patients every day who have unknowingly destroyed their skin barrier through over-exfoliation and layering too many actives," says consultant dermatologist Dr. Sarah Brennan. "The good news is, repair is absolutely possible. The bad news is, it requires radical simplicity."

## The Enemies of a Healthy Barrier

The list of barrier-damaging habits is, honestly, most of us:

**Over-cleansing.** Double cleansing twice daily, using foaming cleansers packed with sulphates — this strips the natural oils your barrier depends on.

**The active overload.** Retinol, vitamin C, AHAs, BHAs, niacinamide, acids — the desire to layer every proven skincare ingredient is understandable, but your barrier wasn't designed for a chemistry experiment.

**Hot water.** The long, hot shower you've been taking? It's dissolving those lipids we mentioned.

**Over-exfoliation.** Once or twice a week with a gentle acid is ample. Daily exfoliation is a fast track to sensitivity.

## The Repair Protocol

The path back to a healthy barrier follows a predictable — and mercifully simple — formula:

**Step 1: Strip back.** For two weeks, use only a gentle, fragrance-free cleanser, a simple moisturiser, and SPF. Nothing else.

**Step 2: Introduce ceramides.** These lipid molecules are the structural backbone of a healthy barrier. Look for them in CeraVe, La Roche-Posay Cicaplast, and Avène Cicalfate.

**Step 3: Reintroduce slowly.** Once your skin has stabilised, add actives back one at a time, with at least two weeks between introductions.

## The Ingredients Worth Knowing

**Ceramides** — The gold standard for barrier repair. Found naturally in skin, they deplete with age and over-cleansing.

**Niacinamide** — Builds keratin (a protein that keeps skin firm) and supports the barrier while also addressing pigmentation and pores. Remarkably compatible with almost everything.

**Hyaluronic acid** — A humectant that draws moisture into the skin. A supportive player, not a barrier repairer in itself.

**Centella asiatica (Cica)** — A plant extract that has proven anti-inflammatory and barrier-strengthening properties. The hero ingredient in Korean skincare for good reason.

**Peptides** — Signal to skin to produce more collagen and support overall skin function. Underrated and underused.

## The Product Edit

The best barrier-supporting products right now sit in an interesting price range — you don't need to spend a fortune, but where you spend matters.

For cleansing, La Roche-Posay's Toleriane Hydrating Gentle Cleanser is the industry benchmark. For treatment, Dr Jart+'s Cicapair Tiger Grass Serum is genuinely transformative. For barrier-focused moisturiser, CeraVe Moisturising Cream performs above its price point in a way that's embarrassing to luxury brands three times the cost.

And at the luxury end? Dr. Barbara Sturm's Barrier Balm earns its place for the most sensitised skins. The texture alone is worth the investment.

## The Bottom Line

Your skin barrier isn't a trend. It's the foundation of every skincare result you're chasing. Protect it, stop fighting it, and everything else — the glow, the texture, the plumpness — follows.

*Skin is not a project to be optimised. It's a living system to be supported.*`,
        coverImage: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=80',
        coverAlt: 'Skincare products arranged on white marble surface',
        category: 'BEAUTY',
        tags: JSON.stringify(['skincare', 'skin barrier', 'dermatology', 'ceramides', 'routine']),
        status: 'PUBLISHED',
        isMembersOnly: true,
        readTime: 8,
        publishedAt: new Date('2024-11-18'),
        authorId: editor.id,
      },
    }),
    prisma.article.upsert({
      where: { slug: 'the-best-investment-coats-2024' },
      update: {},
      create: {
        title: 'The 12 Best Investment Coats of the Season, Ranked',
        slug: 'the-best-investment-coats-2024',
        excerpt: 'A great coat is the most important purchase you\'ll make this season. After weeks of testing and comparing, our editors have found the twelve worth every penny.',
        content: `There are purchases you make and forget. And then there's a coat.

A great coat is the garment you'll reach for 150 days a year, the piece photographed in every autumn and winter memory, the thing people will remember you in. It is, arguably, the most important buy of the season.

We spent three weeks road-testing this season's offerings from the storied houses and the newer names making remarkable things. Here's what we found.

## The Definitive Ranking

### 1. Max Mara 101801 Icon Coat — £2,490

The coat against which all others are measured. Launched in 1981, the 101801 has remained almost entirely unchanged because it has never needed to change. The virgin wool and angora blend creates a weight and drape that no other house has managed to replicate. The camel is the one to buy.

*Best for: The woman who wants to buy once and never buy again.*

### 2. The Row Cliff Coat — £3,450

Mary-Kate and Ashley have created something otherworldly here. The double-faced cashmere is structured yet fluid in a way that defies physics. Available in cream and black. The cream is special.

*Best for: The collector who understands that quality is the ultimate luxury.*

### 3. Toteme Double-Breasted Coat — £895

The first genuinely great coat under £1,000 on this list, and the one we'd recommend without hesitation to anyone who can't justify (or simply doesn't want to spend) four figures on outerwear. The recycled wool blend is exceptional. The fit is architectural.

*Best for: The pragmatist who wants to look expensive without the expense.*

### 4. Sandro Long Wrap Coat — £490

The dark horse. Sandro has quietly produced one of the season's best coats at a price that makes it genuinely accessible. The belted silhouette flatters every body. The deep burgundy is this season's most sophisticated colour choice.

*Best for: The first real investment coat purchase.*

### 5. &Other Stories Oversized Wool Coat — £245

Proof that democratic fashion is having its greatest moment. This coat is £245. It is made from 95% wool. The boxy, oversized cut is precisely on-trend without feeling of-the-moment. We predict you'll still be wearing it in eight years.

*Best for: Anyone who needs convincing that investment dressing doesn't require a trust fund.*

## How to Choose

The criteria are simple: construction, fabric, longevity of design. If a coat still looks right in ten years — in photographs of this precise moment — it was worth the money. If it looks dated by next spring, it was worth nothing.

*Buy the coat. Wear it forever. Edit everything else around it.*`,
        coverImage: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=1200&q=80',
        coverAlt: 'Editorial image of camel wool coat on model',
        category: 'STYLE',
        tags: JSON.stringify(['coats', 'investment pieces', 'autumn', 'winter', 'buying guide']),
        status: 'PUBLISHED',
        isMembersOnly: false,
        readTime: 7,
        publishedAt: new Date('2024-11-20'),
        authorId: admin.id,
      },
    }),
    prisma.article.upsert({
      where: { slug: 'morning-rituals-of-creative-women' },
      update: {},
      create: {
        title: 'The Morning Rituals of the Most Creative Women We Know',
        slug: 'morning-rituals-of-creative-women',
        excerpt: 'We asked nine remarkable women — a jewellery designer, a novelist, a film director, and more — to share the morning routines that set the tone for their most productive days.',
        content: `The morning is the canvas on which the rest of the day is painted. How you begin — the rituals, the rhythms, the specific sequence of small decisions — shapes everything that follows. We asked nine extraordinary women to share their mornings in extraordinary detail.

## Iris Apfel on the Power of Beginning With Beauty

*Creative director, 102*

"I wake up at six. I don't believe in the slow morning — slow mornings lead to slow days. Coffee first, strong, then I get dressed. People think I dress for others. I dress for myself entirely. Putting on something extraordinary before the world begins is an act of self-respect."

## On Solitude and Silence

*Novelist, Elena Marchetti*

"The hour between five and six belongs only to me. I protect it ferociously. No phone, no news, no conversation. I write in this hour — not well, necessarily, but freely. The filter isn't yet active. What comes out in that first hour is the truest version of what I'm trying to say."

## The Creative's Case for Exercise

*Choreographer, Amara Johnson*

"I need to move before I think. The body knows things the mind doesn't yet. An hour of movement — barre, walking, sometimes just stretching in my kitchen — organises my thoughts in a way that sitting with coffee never could. By the time I sit down to create, my body has already started."

## On the Art of a Slow Breakfast

*Chef and restaurateur, Suki Park*

"Breakfast is the meal I make for myself. Every other meal is for other people. So I'm extraordinarily particular. Sourdough I've made myself, aged cheddar, a perfectly boiled egg. Sometimes smoked salmon. Tea, not coffee. The slowness is the point. If I rush breakfast, I rush everything."

## The Minimalist's Morning

*Architect, Lena Fischer*

"My morning takes forty minutes. I have eliminated everything that can be eliminated. Skincare: three products. Breakfast: the same thing every day. Clothes: chosen the night before. The mental space this creates is enormous. People spend hours making small decisions. I don't."

## The Ritual of Reading

*Editor-in-Chief, Marguerite Delacroix*

"Thirty minutes with a physical newspaper, always The FT. I don't read it from front to back — I've learned where to find what I need and what to skip. The ritual isn't about information, exactly. It's about having a relationship with the world before the world has a relationship with me."

*The morning, at its best, is not a race to begin. It's a ceremony of becoming.*`,
        coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
        coverAlt: 'Morning light through window with coffee cup and book',
        category: 'LIFESTYLE',
        tags: JSON.stringify(['morning routine', 'creativity', 'ritual', 'women', 'lifestyle']),
        status: 'PUBLISHED',
        isMembersOnly: true,
        readTime: 9,
        publishedAt: new Date('2024-11-22'),
        authorId: editor.id,
      },
    }),
    prisma.article.upsert({
      where: { slug: 'fragrance-wardrobe-building-guide' },
      update: {},
      create: {
        title: 'How to Build a Fragrance Wardrobe (From Someone Who\'s Done It Wrong Twice)',
        slug: 'fragrance-wardrobe-building-guide',
        excerpt: 'The art of fragrance is misunderstood. It\'s not about finding one perfect scent — it\'s about building a collection that speaks to every version of you. Our beauty director explains everything.',
        content: `I spent a decade searching for my signature scent. I tested hundreds of fragrances, spent small fortunes on bottles that disappointed me within a week, and drove perfumers across Europe to mild exasperation with my inability to commit.

What I eventually understood — too late, as most important lessons arrive — is that the premise was wrong. A signature scent is not the point. A fragrance wardrobe is.

## Why One Scent Is Never Enough

The way we dress in layers, mixing textures and weights to suit mood and weather and occasion, is exactly how we should approach fragrance. We are not the same person in every context. Our scent should reflect that.

A fragrance wardrobe has, at minimum, three registers: a daytime scent (clean, fresh, office-appropriate), an evening scent (richer, more complex, designed to be remembered), and a comfort scent (the one you reach for on difficult days, the one that feels like home).

## Building the Foundation

**The Day Scent**

This is the scent you wear when you need to move through the world with presence but not statement. Clean, elegant, easily described. Aesop Marrakech Intense is the industry standard for good reason — the woody spice of it is immediately recognisable without announcing itself. Diptyque's Philosykos — a fig tree in full summer — is similarly impeccable.

For something more accessible: Jo Malone's Wood Sage & Sea Salt. It is practically synonymous with professional competence.

**The Evening Scent**

The scent that enters a room before you do and lingers after you leave. This is where you can be ambitious. Tom Ford Black Orchid is the benchmark: dark, narcotic, completely unforgettable. Maison Margiela's Replica Jazz Club wraps vetiver and rum around you like a leather jacket you borrowed and kept. For the woman who wants something less well-known: Serge Lutens' Ambre Sultan is a masterpiece.

**The Comfort Scent**

The scent of safety, of home, of the version of yourself you are when no one else is watching. For many, this is a vanilla or a musk. For others, it's something more specific — a grandmother's soap, a favourite bookshop, a particular forest. Chanel's Coromandel has an incense-and-wood warmth that I consider emotionally complex. Maison Louis Marie's No.04 Bois de Balincourt is cedar and vanilla and entirely perfect.

## The Art of Application

Behind the ears is a myth. Or rather, it's not wrong, but it's not the whole story. The best places for fragrance are the inner wrists, the inner elbows, the base of the throat, and — for an all-day presence — the nape of the neck and the décolletage.

Do not rub your wrists together. This breaks the molecular structure of the top notes and shortens longevity.

Apply to clean, moisturised skin. Dry skin eats fragrance. If you want a scent to last, apply unscented body lotion first.

## The Investment Question

Fine fragrance is one of the most worthwhile beauty investments. A 50ml bottle of an exceptional scent, worn judiciously, will last the better part of a year. The cost per wear is negligible. The emotional return is immeasurable.

The houses worth the investment: Maison Margiela Replica line, Diptyque, Le Labo, Byredo, Frederic Malle, Serge Lutens. These are not luxury goods — they are considered artworks in liquid form.

*Build your collection slowly. Wear each new addition for a week before committing. A fragrance wardrobe is not assembled; it evolves.*`,
        coverImage: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=1200&q=80',
        coverAlt: 'Collection of perfume bottles on vanity table',
        category: 'BEAUTY',
        tags: JSON.stringify(['fragrance', 'perfume', 'beauty guide', 'scent', 'collection']),
        status: 'PUBLISHED',
        isMembersOnly: false,
        readTime: 7,
        publishedAt: new Date('2024-11-25'),
        authorId: editor.id,
      },
    }),
    prisma.article.upsert({
      where: { slug: 'the-art-of-the-capsule-wardrobe' },
      update: {},
      create: {
        title: 'The Art of the Capsule Wardrobe: A Real Guide for Real Wardrobes',
        slug: 'the-art-of-the-capsule-wardrobe',
        excerpt: 'Forget the Pinterest boards of thirty identical cream pieces. A genuine capsule wardrobe is more interesting — and more individual — than that. Here\'s how to build one that actually works for your life.',
        content: `The concept of the capsule wardrobe has been warped beyond recognition.

In its original incarnation — Susie Faux's 1970s concept, later popularised by Donna Karan's 7 Easy Pieces collection — the capsule was a considered set of interchangeable pieces that formed the backbone of a working wardrobe. It was practical, intelligent, anti-trend.

What it became: a Pinterest board of identically beige flat lays that look nothing like a life actually being lived.

## What a Capsule Wardrobe Actually Is

A capsule wardrobe is a selection of pieces that work together, that suit your actual life, and that you will actually wear. The number is irrelevant. The aesthetic is your own. The only requirement is that each piece earns its space by earning its wear.

The traditional guide suggests 33 pieces for a season. But for most women with full lives, this is laughably unrealistic. A more honest number is 50–60 pieces per season, including shoes, bags, and outerwear.

## The Building Blocks

**Tops**

You need fewer than you think. Four or five excellent tops — two or three long-sleeve, two or three short-sleeve — form the backbone. The test: if you wouldn't wear it this week, don't keep it.

**Bottoms**

Two pairs of excellent trousers (one tailored, one relaxed), two skirts (one midi, one shorter), two or three pairs of jeans if jeans are part of your life. The jeans must fit correctly. Incorrect-fitting jeans are the surest route to a wardrobe that "never works."

**Dresses**

One or two. A dress that works for the office and a dinner should be the same dress. If you need separate dresses for separate contexts, either simplify your social life or accept that this particular piece of capsule theory doesn't apply to you.

**Outerwear**

One great coat. One lighter jacket. One rain-resistant option. That's it.

**Shoes**

Four pairs of shoes covers most lives: one pair of everyday flats or low heels, one pair of trainers, one pair of boots (knee-high or ankle, your preference), one pair of evening-appropriate shoes.

## The Piece Most Often Ignored

Knitwear. The category least discussed and most important. Good knitwear transforms an outfit in the way nothing else can. A beautiful cashmere or merino knit makes jeans look expensive, makes simple trousers look considered, makes a summer dress wearable through autumn.

Invest here.

## Editing Your Existing Wardrobe

The capsule process is less about buying new and more about seeing what you already have clearly. The exercise: lay everything on your bed. Every item. Ask three questions: Do I wear this? Does it fit correctly? Does it still represent who I am? Anything answered no to any of these leaves.

What remains, after honest evaluation, is your actual capsule wardrobe. Shop only to fill genuine gaps.

*The capsule wardrobe is not a destination. It's a practice.*`,
        coverImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=80',
        coverAlt: 'Neatly organised wardrobe with neutral toned clothing',
        category: 'STYLE',
        tags: JSON.stringify(['capsule wardrobe', 'minimalism', 'style guide', 'fashion', 'shopping']),
        status: 'PUBLISHED',
        isMembersOnly: true,
        readTime: 6,
        publishedAt: new Date('2024-11-28'),
        authorId: admin.id,
      },
    }),
    prisma.article.upsert({
      where: { slug: 'interior-design-trends-2025' },
      update: {},
      create: {
        title: 'Interior Obsessions: The Spaces We Want to Live In for 2025',
        slug: 'interior-design-trends-2025',
        excerpt: 'From the return of warm minimalism to the rise of "broken-plan" living, the most influential interior designers share what\'s coming next — and what we should stop doing immediately.',
        content: `The home has never been more scrutinised. Pandemic living transformed our relationship with our interiors in ways that are still unfolding — and as we settle into something resembling normality, the spaces we want to inhabit have changed dramatically.

We spoke with some of the most influential interior designers working today to understand what they're creating, what they're leaving behind, and what you should do with that dating grey carpet immediately.

## The End of Grey

"Cold grey is finished," says interior designer Ilse Crawford with characteristic directness. "It was always a strange choice — a colour that leaches warmth and makes people feel vaguely unwell. People are finally coming back to warmth. To putty and clay and terracotta. To colours that make the light look beautiful."

The data supports this. Paint manufacturers report a 40% decline in grey paint sales over the past two years, offset by increases in warm neutrals — Farrow & Ball's Dimity, Little Greene's French Grey (which is, confusingly, warm), and Lick's extraordinary line of earthy tones.

## The Return of Texture

The smooth, flat surfaces of late-2010s minimalism are giving way to something more textural, more considered. Boucle — the looped, nubby fabric associated with Chanel jackets — is now upholstering everything from sofas to headboards. Limewash plaster is returning to walls, bringing with it the depth and variation that perfect plaster removes.

"Texture is how you feel a room rather than see it," says designer Ilaria Marelli. "A room with beautiful texture will always feel richer than one without it, regardless of budget."

## Broken-Plan Living

The open-plan era is ending. The promise of space and light that the open plan offered proved, in practice, to be a promise of noise and disorder. The kitchen island became a visual backdrop for every meal, meeting, and moment of solitude.

"People want rooms again," says architect Sophie Bates. "Rooms that close. Rooms with a specific purpose. The living room that feels separate from the kitchen, the reading room you can escape to, the bedroom that isn't visible from anywhere else."

## Inherited and Found

The most interesting interiors of the moment mix the new with the thoroughly old — inherited furniture, found objects, vintage lighting. The aesthetic is less showroom, more collected-over-a-lifetime. It takes skill to pull off and considerable restraint: every found piece needs to be genuinely good.

The best vintage dealers worth knowing: 1stDibs for investment pieces, Vinterior for mid-century British, Selency for French finds.

## What To Do Right Now

If you're updating your home in 2025, start with paint. It is the most transformative change at the lowest cost. Choose a warm neutral — not white, which reads cold, but something with yellow or pink or brown undertones. Light the room correctly; most rooms are under-lit and too harshly lit. Add texture through cushions and throws before you add anything new.

Then — only then — consider the larger changes.

*The home should feel like you. Not like an aspiration. Not like a magazine. Like the most resolved version of exactly who you are.*`,
        coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80',
        coverAlt: 'Warm minimalist living room with boucle sofa and terracotta walls',
        category: 'LIFESTYLE',
        tags: JSON.stringify(['interiors', 'home design', 'trends 2025', 'decor', 'living']),
        status: 'PUBLISHED',
        isMembersOnly: false,
        readTime: 8,
        publishedAt: new Date('2024-12-01'),
        authorId: editor.id,
      },
    }),
    prisma.article.upsert({
      where: { slug: 'what-to-wear-christmas-party' },
      update: {},
      create: {
        title: 'What to Actually Wear to Every Christmas Party This Season',
        slug: 'what-to-wear-christmas-party',
        excerpt: 'Not the red sequin dress. Not the scratchy tinsel headband. We\'ve solved every party dressing scenario from the office to the black tie, with options at every price point.',
        content: `The festive dressing problem is not a lack of options. It is the overwhelming abundance of them, combined with the very specific nature of every event you'll attend and the particular anxiety that comes with navigating them.

We've solved it. Every scenario, every dress code, every budget.

## The Office Party

**The brief:** Appropriate for work, festive enough to signal effort, comfortable enough to last until midnight.

**The approach:** The slip dress is your best friend here. A midi-length silk or satin slip in a muted jewel tone — deep green, sapphire, burgundy — reads festive without screaming it. Layer with a blazer you can remove when the dancing starts.

**The mistake to avoid:** Sequins in the office party context are a bold choice. They work if your relationship with your colleagues is robust and your company culture supports it. If you're uncertain, they're a risk.

**Options we love:** Reformation's silk midi in forest green (£278), H&M's satin wrap dress in navy (£49.99), Mango's cowl-neck slip in chocolate (£59.99).

## The Drinks Party

**The brief:** One to two hours, standing, cocktails in hand.

**The approach:** This is where you can take the biggest risk. A striking top with excellent trousers. An unusual dress. Something with an interesting sleeve. You'll be standing in one place, being looked at — make it worth looking at.

**Options we love:** A co-ord set in a luxe fabric (velvet, jacquard, rich satin). Self-Portrait's tops are currently the best in their price category. For an investment: Jacquemus or Christopher Kane.

## The Black Tie

**The brief:** Maximum formality. The dress you'll remember in twenty years.

**The approach:** Column dress or a dramatic ball gown. Nothing in between. The column is eternally elegant: in black, ivory, or a deep jewel tone, with exceptional shoes and jewellery that earns attention.

**The investment:** This is the event that justifies a piece from a storied house. A Roland Mouret, an Emilia Wickstead, a Jenny Packham. These are not purchases — they are archives.

**For something more accessible:** Ghost London makes beautiful black tie at a fraction of the cost. Their satin column dresses have clothed several women we know to considerable compliment.

## The Family Gathering

**The brief:** Warm, comfortable, festive but not theatrical.

**The approach:** Your most beautiful knitwear. A cashmere turtleneck or an oversized mohair jumper in a festive colour — deep red, pine green, a warm cream. Good trousers. Loafers or low-heeled boots. You will be remembered as elegant and comfortable, which is exactly right.

## The Investment That Covers Everything

If you're buying one thing for the festive season, make it a slip dress in deep jewel or neutral that can be dressed up and down with accessories and layers. It will outlast the season and every season beyond it.

*The best party outfit is the one you put on and forget. The dress that requires adjustment, that causes discomfort, that you're thinking about all night — that's the wrong dress.*`,
        coverImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80',
        coverAlt: 'Woman in elegant burgundy slip dress at evening event',
        category: 'STYLE',
        tags: JSON.stringify(['party dressing', 'christmas', 'festive', 'evening wear', 'style guide']),
        status: 'PUBLISHED',
        isMembersOnly: false,
        readTime: 5,
        publishedAt: new Date('2024-12-05'),
        authorId: admin.id,
      },
    }),
  ])

  console.log('✓ Articles created')

  // Collections
  const collection1 = await prisma.collection.upsert({
    where: { slug: 'the-winter-edit' },
    update: {},
    create: {
      title: 'The Winter Edit',
      slug: 'the-winter-edit',
      description: 'The pieces our editors are reaching for this season. Considered, investment-worthy, and built to last.',
      coverImage: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e4?w=800&q=80',
      category: 'STYLE',
      isPublished: true,
      curatorId: admin.id,
    },
  })

  const collection2 = await prisma.collection.upsert({
    where: { slug: 'beauty-cabinet-essentials' },
    update: {},
    create: {
      title: 'Beauty Cabinet Essentials',
      slug: 'beauty-cabinet-essentials',
      description: 'The hero products that earn their place on the shelf — and in your routine. Our beauty team\'s non-negotiables.',
      coverImage: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
      category: 'BEAUTY',
      isPublished: true,
      curatorId: editor.id,
    },
  })

  const collection3 = await prisma.collection.upsert({
    where: { slug: 'party-season-edit' },
    update: {},
    create: {
      title: 'Party Season Edit',
      slug: 'party-season-edit',
      description: 'Everything you need for the most stylish festive season. From statement dresses to the perfect accessories.',
      coverImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
      category: 'STYLE',
      isPublished: true,
      curatorId: admin.id,
    },
  })

  // Link products to collections
  await Promise.all([
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection1.id, productId: 'prod_001' } },
      update: {},
      create: { collectionId: collection1.id, productId: 'prod_001', order: 1 },
    }),
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection1.id, productId: 'prod_006' } },
      update: {},
      create: { collectionId: collection1.id, productId: 'prod_006', order: 2 },
    }),
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection1.id, productId: 'prod_011' } },
      update: {},
      create: { collectionId: collection1.id, productId: 'prod_011', order: 3 },
    }),
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection1.id, productId: 'prod_009' } },
      update: {},
      create: { collectionId: collection1.id, productId: 'prod_009', order: 4 },
    }),
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection2.id, productId: 'prod_005' } },
      update: {},
      create: { collectionId: collection2.id, productId: 'prod_005', order: 1 },
    }),
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection2.id, productId: 'prod_008' } },
      update: {},
      create: { collectionId: collection2.id, productId: 'prod_008', order: 2 },
    }),
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection2.id, productId: 'prod_012' } },
      update: {},
      create: { collectionId: collection2.id, productId: 'prod_012', order: 3 },
    }),
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection3.id, productId: 'prod_002' } },
      update: {},
      create: { collectionId: collection3.id, productId: 'prod_002', order: 1 },
    }),
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection3.id, productId: 'prod_003' } },
      update: {},
      create: { collectionId: collection3.id, productId: 'prod_003', order: 2 },
    }),
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection3.id, productId: 'prod_007' } },
      update: {},
      create: { collectionId: collection3.id, productId: 'prod_007', order: 3 },
    }),
    prisma.collectionProduct.upsert({
      where: { collectionId_productId: { collectionId: collection3.id, productId: 'prod_010' } },
      update: {},
      create: { collectionId: collection3.id, productId: 'prod_010', order: 4 },
    }),
  ])

  console.log('✓ Collections created and linked')

  // Newsletter subscription for the member
  await prisma.newsletterSubscription.upsert({
    where: { userId: member.id },
    update: {},
    create: {
      userId: member.id,
      email: member.email,
      preferences: JSON.stringify(['STYLE', 'BEAUTY']),
    },
  })

  // Sample wishlist items for member
  await Promise.all([
    prisma.wishlistItem.upsert({
      where: { userId_productId: { userId: member.id, productId: 'prod_001' } },
      update: {},
      create: { userId: member.id, productId: 'prod_001' },
    }),
    prisma.wishlistItem.upsert({
      where: { userId_productId: { userId: member.id, productId: 'prod_004' } },
      update: {},
      create: { userId: member.id, productId: 'prod_004' },
    }),
    prisma.wishlistItem.upsert({
      where: { userId_productId: { userId: member.id, productId: 'prod_007' } },
      update: {},
      create: { userId: member.id, productId: 'prod_007' },
    }),
  ])

  // Saved articles for member
  await Promise.all([
    prisma.savedArticle.upsert({
      where: { userId_articleId: { userId: member.id, articleId: articles[0].id } },
      update: {},
      create: { userId: member.id, articleId: articles[0].id },
    }),
    prisma.savedArticle.upsert({
      where: { userId_articleId: { userId: member.id, articleId: articles[2].id } },
      update: {},
      create: { userId: member.id, articleId: articles[2].id },
    }),
  ])

  console.log('✓ Member data seeded')
  console.log('')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('  ANK Editorial — Seed Complete')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('')
  console.log('  Admin:  editor@ank.com / admin123')
  console.log('  Editor: style@ank.com / editor123')
  console.log('  Member: member@example.com / member123')
  console.log('')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
