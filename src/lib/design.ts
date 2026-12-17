type Artwork = {
  title: string;
  image: string;
  alt: string;
  caption: string;
};

export type DesignConcept = {
  slug: string;
  title: string;
  medium: string;
  description: string;
  brief: string;
  approach: string;
  assets: readonly [Artwork, ...Artwork[]];
};

export const CONCEPT_DISCLOSURE = 'These studies use fictional briefs and AI-assisted imagery.';

export const DESIGN_CONCEPTS: readonly DesignConcept[] = [
  {
    slug: 'rove-form',
    title: 'Rove Form',
    medium: 'Apparel and merchandise',
    description: 'A clothing capsule with contour graphics designed to work across garments, woven labels and printed tags.',
    brief: 'Give an outdoor-inspired apparel line a recognizable identity without relying on large logos.',
    approach: 'Use contour lines as the main graphic, with rust and charcoal providing a common palette across the range. Reduce the mark to a small woven label where space is limited.',
    assets: [
      {
        title: 'Apparel flat lay',
        image: '/design/rove-form-apparel.webp',
        alt: 'Folded rust and charcoal garments with cream contour graphics and a paper hang tag.',
        caption: 'The same contour graphic carries from the charcoal tee to the rust sweatshirt.',
      },
      {
        title: 'Hang tag and woven label',
        image: '/design/rove-form-tags.webp',
        alt: 'A paper Rove Form hang tag and woven label against a close-up of knit clothing.',
        caption: 'The tag uses the full identity while the smaller woven label keeps the wordmark legible.',
      },
      {
        title: 'Collection lookbook',
        image: '/design/rove-form-lookbook.webp',
        alt: 'A terracotta sweatshirt and a charcoal shirt with cream contour graphics on a studio clothing rack.',
        caption: 'A front-on view shows how the graphic sits differently on the two garment cuts.',
      },
    ],
  },
  {
    slug: 'tandem-objects',
    title: 'Tandem Objects',
    medium: 'Accessories and packaging',
    description: 'An eyewear concept with an identity that connects the frames, hard case, presentation box and cleaning cloth.',
    brief: 'Make a set of small accessories feel like one product family while giving each piece a clear purpose.',
    approach: 'Take the oval shapes from the lenses and repeat them as an offset pair. Pair amber frames with lilac and aubergine so the colors work across fabrics and packaging.',
    assets: [
      {
        title: 'Eyewear and hard case',
        image: '/design/tandem-objects-eyewear.webp',
        alt: 'Amber acetate glasses beside a lilac Tandem Objects case, cloth and aubergine box.',
        caption: 'Lilac separates the case from the warm frames, while the oval mark links the two.',
      },
      {
        title: 'Presentation box',
        image: '/design/tandem-objects-box.webp',
        alt: 'An open Tandem Objects eyewear box with a lilac insert, amber glasses and a care card.',
        caption: 'The insert organizes the pieces. The care card brings the mark into the unpacking sequence.',
      },
      {
        title: 'Cleaning cloth',
        image: '/design/tandem-objects-cloth.webp',
        alt: 'A lilac cleaning cloth with offset oval rings displayed beside amber acetate glasses.',
        caption: 'A repeat of the small oval mark gives a practical accessory its own pattern.',
      },
    ],
  },
  {
    slug: 'foldwater',
    title: 'Foldwater',
    medium: 'Brand identity and packaging',
    description: 'A folded ribbon ties together the cans, retail packaging and outdoor poster for a fictional sparkling water.',
    brief: 'Make a new sparkling water easy to spot on a shelf and recognizable on a poster.',
    approach: 'Keep the folded ribbon consistent across formats. Reverse the mint and teal on the cans, then scale the cobalt ribbon up for the carton and poster.',
    assets: [
      {
        title: 'Can labels',
        image: '/design/foldwater-cans.webp',
        alt: 'Two Foldwater cans in mint and deep teal, each with a wide folded ribbon down the front.',
        caption: 'The ribbon and wordmark stay in the same position across both can colorways.',
      },
      {
        title: 'Retail carton',
        image: '/design/foldwater-carton.webp',
        alt: 'A teal Foldwater paperboard carrier with a cobalt ribbon pattern, shown next to a mint can.',
        caption: 'The ribbon wraps around the carrier so the pattern continues across two faces.',
      },
      {
        title: 'Outdoor poster',
        image: '/design/foldwater-campaign.webp',
        alt: 'A Foldwater poster with cobalt folded ribbons and a mint can on a pale background.',
        caption: 'A larger ribbon and a clear product name make the poster easy to read at a distance.',
      },
    ],
  },
  {
    slug: 'margin',
    title: 'Margin',
    medium: 'Editorial design',
    description: 'A print identity for a fictional architecture journal, built around generous margins, monochrome photography and burgundy type.',
    brief: 'Create a journal that gives architecture photography room and feels considered in print.',
    approach: 'Use one serif masthead and one burgundy rule across the cover, inner pages and subscription insert. Keep the photographs monochrome so material and light remain the focus.',
    assets: [
      {
        title: 'Journal cover',
        image: '/design/margin-cover.webp',
        alt: 'A cream Margin journal cover with a burgundy masthead above a black-and-white photograph of concrete archways.',
        caption: 'A narrow burgundy rule frames the title and photograph on the cover.',
      },
      {
        title: 'Feature spread',
        image: '/design/margin-spread.webp',
        alt: 'An open magazine spread titled Concrete and Light, with an architectural photograph on the right page.',
        caption: 'The article and photograph get a page each. The burgundy line carries the cover layout inside.',
      },
      {
        title: 'Subscription insert',
        image: '/design/margin-subscription.webp',
        alt: 'A cream Margin subscription card with a black-and-white architecture photograph beside a wine-red envelope.',
        caption: 'The mailer pairs the same serif masthead with a small monochrome photograph.',
      },
    ],
  },
  {
    slug: 'field-atlas',
    title: 'Field Atlas',
    medium: 'Exhibition graphics and wayfinding',
    description: 'A gallery entrance and take-away guide for a fictional geography exhibition.',
    brief: 'Make an exhibition recognizable from the lobby and easy to navigate once inside.',
    approach: 'Use navy labels for information and a large yellow shape for orientation. Repeat the contour lines in both the entrance graphics and hand-held guide.',
    assets: [
      {
        title: 'Exhibition entrance',
        image: '/design/field-atlas-entrance.webp',
        alt: 'Field Atlas exhibition lettering and navy contour lines applied to a museum entrance.',
        caption: 'The large wordmark identifies the exhibition while contour lines carry across the entrance surface.',
      },
      {
        title: 'Visitor guide and ticket',
        image: '/design/field-atlas-guide.webp',
        alt: 'A folded Field Atlas guide with a contour diagram and a matching yellow admission card.',
        caption: 'The guide repeats the entrance visuals at reading distance, using a yellow block to highlight the main area.',
      },
    ],
  },
  {
    slug: 'common-ground',
    title: 'Common Ground',
    medium: 'Event identity and print',
    description: 'A modular print identity for a fictional neighborhood maker fair.',
    brief: 'Give a neighborhood fair an identity that feels welcoming on a wall poster and remains recognizable at the venue.',
    approach: 'Build the layouts from repeatable arches, circles and blocks. Use terracotta and lavender together while black type carries the event name.',
    assets: [
      {
        title: 'Event posters',
        image: '/design/common-ground-posters.webp',
        alt: 'Terracotta and lilac Common Ground maker fair posters with bold geometric shapes.',
        caption: 'The headline leads the main poster. An alternate sheet puts the modular pattern first.',
      },
      {
        title: 'Venue sign and program',
        image: '/design/common-ground-signage.webp',
        alt: 'A freestanding Common Ground sign and matching paper program with modular shapes.',
        caption: 'The sign uses fewer shapes to keep the title readable from a distance. The program brings back the denser pattern.',
      },
    ],
  },
  {
    slug: 'open-current',
    title: 'Open Current',
    medium: 'Publication and information design',
    description: 'An annual report concept that uses a river shape to connect the cover and interior diagrams.',
    brief: 'Create a report that helps people orient themselves quickly when moving between the cover and a feature spread.',
    approach: 'Set the main information in navy, use cyan for the river and reserve orange for small highlights. The illustrated diagram uses fictional material with no numerical claims.',
    assets: [
      {
        title: 'Report cover',
        image: '/design/open-current-cover.webp',
        alt: 'A white Open Current annual report cover with a curved cyan river graphic and orange accent.',
        caption: 'A large river bend gives the report a visual cue before the reader opens it.',
      },
      {
        title: 'Diagram spread',
        image: '/design/open-current-spread.webp',
        alt: 'An open report with a wide blue river diagram and a small legend across two pages.',
        caption: 'The river connects the spread across the gutter. The legend groups the colors and shapes in one place.',
      },
    ],
  },
  {
    slug: 'night-signal',
    title: 'Night Signal',
    medium: 'Music artwork and campaign',
    description: 'An identity for a fictional electronic release, adapted from a record sleeve to square and vertical campaign formats.',
    brief: 'Develop an album identity that reads the same on a physical sleeve and in compact promotional formats.',
    approach: 'Keep one angular signal line and a single chartreuse wordmark. Extend or crop the line to suit the format while leaving the title clear.',
    assets: [
      {
        title: 'Vinyl sleeve',
        image: '/design/night-signal-sleeve.webp',
        alt: 'A Night Signal record sleeve with a chartreuse title and magenta signal path on a dark background.',
        caption: 'A single bright path fills the sleeve while leaving space for the title.',
      },
      {
        title: 'Campaign formats',
        image: '/design/night-signal-promo.webp',
        alt: 'Square and vertical Night Signal campaign cards with the same magenta path and chartreuse title.',
        caption: 'The same line extends up the vertical format and folds tightly in the square version.',
      },
    ],
  },
];
