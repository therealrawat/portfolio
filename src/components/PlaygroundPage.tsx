import { useMemo, useState, type ComponentType, type SVGProps } from 'react';
import { ArrowLeft, ArrowUpRight, Gamepad2, Github } from 'lucide-react';
import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Center } from '@astryxdesign/core/Center';
import { Divider } from '@astryxdesign/core/Divider';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { Grid } from '@astryxdesign/core/Grid';
import { Icon } from '@astryxdesign/core/Icon';
import { Layout, LayoutContent, LayoutHeader } from '@astryxdesign/core/Layout';
import { Section } from '@astryxdesign/core/Section';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Tab, TabList } from '@astryxdesign/core/TabList';
import { Heading, Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Token } from '@astryxdesign/core/Token';
import { navigateTo } from '../utils/navigation';

type ItemCategory = 'Games' | 'Components';
type CategoryFilter = 'All' | ItemCategory;
type SortOrder = 'featured' | 'az';

interface ShowcaseItem {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  category: ItemCategory;
  tags: string[];
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'lowwhiskey-cards',
    order: 1,
    title: 'Lowwhiskey Cards',
    subtitle: 'Offline Solitaire & Real-Time Multiplayer Card Table',
    description:
      'Browser card table with client-side Klondike Solitaire plus real-time multiplayer Court Piece (Rung), 13-Card Indian Rummy, and Bluff.',
    category: 'Games',
    tags: ['React 19', 'Socket.IO', 'Node.js', 'TypeScript'],
    icon: Gamepad2,
    liveUrl: 'https://lowwhiskey-cards.pages.dev/',
    imageUrl: 'https://pub-417b8147259c4472ab0f43e44681d434.r2.dev/portfolio/lowwhiskey-cards/lowwhiskey-card_home.webp',
    githubUrl: 'https://github.com/therealrawat/lowwhiskey-cards',
  },
  {
    id: 'immoral-combat',
    order: 2,
    title: 'Immoral Combat',
    subtitle: '3D WebGL Arcade Fighter',
    description:
      'Arcade fighting game featuring procedural 3D animation blending, head-tracked speech bubbles, damage vignettes, and instant K.O. physics.',
    category: 'Games',
    tags: ['Three.js', 'GSAP', 'WebGL', 'TypeScript'],
    icon: Gamepad2,
    liveUrl: 'https://immoral-combat.netlify.app/',
    imageUrl: 'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ic1.png',
  },
];

  function ShowcaseCard({ item }: { item: ShowcaseItem }) {
    return (
      <Card padding={0}>
        <AspectRatio ratio={16 / 9} fit="cover">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.title}
              loading="lazy"
            />
          ) : (
            <Section variant="muted" padding={6}>
              <Center width="100%" height="100%">
                <VStack gap={2} hAlign="center">
                  <Icon icon={item.icon} size="lg" color="secondary" />
                  <Text type="supporting" color="secondary" size="sm">
                    {item.subtitle}
                  </Text>
                </VStack>
              </Center>
            </Section>
          )}
        </AspectRatio>

        <Section variant="transparent" padding={4}>
          <VStack gap={3}>
            <HStack gap={2} hAlign="between" vAlign="center">
              <Heading level={3}>{item.title}</Heading>
              <Token label={item.category === 'Games' ? 'Game' : 'Component'} size="sm" />
            </HStack>

            <Text type="body" size="sm" color="secondary">
              {item.description}
            </Text>

            <HStack gap={1} wrap="wrap">
              {item.tags.map((tag) => (
                <Token key={tag} label={tag} size="sm" />
              ))}
            </HStack>

            <HStack gap={2} wrap="wrap">
              {item.liveUrl && (
                <Button
                  label="Play live"
                  variant="primary"
                  size="sm"
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  endContent={<Icon icon={ArrowUpRight} size="sm" />}
                />
              )}
              {item.githubUrl && (
                <Button
                  label="Source"
                  variant="secondary"
                  size="sm"
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<Icon icon={Github} size="sm" />}
                />
              )}
            </HStack>
          </VStack>
        </Section>
      </Card>
    );
  }

  function ShowcaseSection({
    category,
    items,
  }: {
    category: ItemCategory;
    items: ShowcaseItem[];
  }) {
    return (
      <VStack gap={4}>
        <HStack gap={2} vAlign="center">
          <Heading level={2}>{category}</Heading>
          <Badge label={items.length} variant="neutral" />
        </HStack>
        <Grid columns={{ minWidth: 300, max: 3 }} gap={4}>
          {items.map((item) => (
          <ShowcaseCard key={item.id} item={item} />
          ))}
        </Grid>
      </VStack>
    );
  }

  export default function PlaygroundPage() {
    const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
    const [search, setSearch] = useState('');
    const [sortOrder, setSortOrder] = useState<SortOrder>('featured');

    const counts = useMemo(
      () => ({
        All: SHOWCASE_ITEMS.length,
        Games: SHOWCASE_ITEMS.filter((item) => item.category === 'Games').length,
        Components: SHOWCASE_ITEMS.filter((item) => item.category === 'Components').length,
      }),
      [],
    );

    const filtered = useMemo(() => {
      const byCategory =
        activeCategory === 'All'
          ? SHOWCASE_ITEMS
          : SHOWCASE_ITEMS.filter((item) => item.category === activeCategory);

      const query = search.trim().toLowerCase();
      const byQuery = query
        ? byCategory.filter(
          (item) =>
    item.title.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.tags.some((tag) => tag.toLowerCase().includes(query)),
        )
      : byCategory;

    const sorted = [...byQuery];
    if (sortOrder === 'az') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      sorted.sort((a, b) => a.order - b.order);
    }
    return sorted;
  }, [activeCategory, search, sortOrder]);

  const sections = useMemo(() => {
    if (activeCategory !== 'All') {
      return filtered.length > 0 ? [{ category: activeCategory, items: filtered }] : [];
    }
    const order: ItemCategory[] = ['Games', 'Components'];
    return order
      .map((category) => ({
        category,
        items: filtered.filter((item) => item.category === category),
      }))
      .filter((section) => section.items.length > 0);
  }, [activeCategory, filtered]);

  const isComponentsEmpty = activeCategory === 'Components' && counts.Components === 0 && !search.trim();

  return (
    <Layout
      contentWidth={1120}
      height="auto"
      padding={6}
      header={
        <LayoutHeader hasDivider padding={6}>
          <VStack gap={3} paddingBlockStart={10}>
            <HStack>
              <Button
                label="Back to home"
                variant="ghost"
                size="sm"
                icon={<Icon icon={ArrowLeft} size="sm" />}
                onClick={() => navigateTo('home')}
              />
            </HStack>
            <VStack gap={1}>
              <Heading level={1}>Playground</Heading>
              <Text type="supporting" color="secondary">
                A place for my created browser games and custom UI components.
              </Text>
            </VStack>
          </VStack>
        </LayoutHeader>
      }
      content={
        <LayoutContent role="main" padding={6}>
          <VStack gap={6}>
            <VStack gap={4}>
              <TextInput
                label="Search games and components"
                isLabelHidden
                placeholder="Search games or components"
                value={search}
                onChange={setSearch}
                startIcon="search"
                hasClear
                size="lg"
              />

              <HStack hAlign="between" vAlign="center" gap={4} wrap="wrap">
                <TabList
                  value={activeCategory}
                  onChange={(value) => setActiveCategory(value as CategoryFilter)}
                  size="md"
                >
                  <Tab
                    value="All"
                    label="All"
                    endContent={<Badge label={counts.All} variant="neutral" />}
                  />
                  <Tab
                    value="Games"
                    label="Games"
                    endContent={<Badge label={counts.Games} variant="neutral" />}
                  />
                  <Tab
                    value="Components"
                    label="Components"
                    endContent={<Badge label={counts.Components} variant="neutral" />}
                  />
                </TabList>

                <SegmentedControl
                  label="Sort order"
                  value={sortOrder}
                  onChange={(value) => setSortOrder(value as SortOrder)}
                  size="sm"
                >
                  <SegmentedControlItem value="featured" label="Featured" />
                  <SegmentedControlItem value="az" label="A–Z" />
                </SegmentedControl>
              </HStack>
            </VStack>

            {sections.length === 0 ? (
              <Center paddingBlock={8}>
                {isComponentsEmpty ? (
                  <EmptyState
                    title="No components added yet"
                    description="Custom UI components you build will appear here."
                    actions={
                      <Button
                        label="View games"
                        variant="secondary"
                        onClick={() => setActiveCategory('Games')}
                      />
                    }
                  />
                ) : (
                  <EmptyState
                    title="No matching items"
                    description="Try clearing your search or switching categories."
                    actions={
                      <Button
                        label="Reset filters"
                        variant="secondary"
                        onClick={() => {
                          setSearch('');
                          setActiveCategory('All');
                        }}
                      />
                    }
                  />
                )}
              </Center>
            ) : (
              <VStack gap={6}>
                {sections.flatMap((section, index) => [
                  ...(index > 0 ? [<Divider key={`divider-${section.category}`} />] : []),
                  <ShowcaseSection
                    key={section.category}
                    category={section.category}
                    items={section.items}
                  />,
                ])}
              </VStack>
            )}
          </VStack>
        </LayoutContent>
      }
    />
  );
}
