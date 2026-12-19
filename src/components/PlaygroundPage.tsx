import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Center } from '@astryxdesign/core/Center';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { Grid } from '@astryxdesign/core/Grid';
import { Icon } from '@astryxdesign/core/Icon';
import { Layout, LayoutContent } from '@astryxdesign/core/Layout';
import { Section } from '@astryxdesign/core/Section';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Tab, TabList } from '@astryxdesign/core/TabList';
import { Heading, Text } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';

type ItemCategory = 'Games' | 'Components';
type CategoryFilter = 'All' | ItemCategory;

interface ShowcaseItem {
  id: string;
  title: string;
  platform: string;
  category: ItemCategory;
  tag?: string;
  liveUrl?: string;
  githubUrl?: string;
  itchUrl?: string;
  imageUrl?: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'garhwali-dida',
    title: 'Garhwali Dida',
    platform: 'Playable in browser',
    category: 'Games',
    tag: '16-Bit Arcade',
    liveUrl: 'https://garhwali-dida.pages.dev/',
    itchUrl: 'https://priyanshurawat.itch.io/garhwali-dida',
    imageUrl: 'https://pub-afda1530811e4b0dbb5c85f805a3eadc.r2.dev/assets/shared/bg-day-trail.webp',
  },
  {
    id: 'lowwhiskey-cards',
    title: 'Lowwhiskey Cards',
    platform: 'Playable in browser',
    category: 'Games',
    tag: 'Multiplayer',
    liveUrl: 'https://lowwhiskey-cards.pages.dev/',
    imageUrl: 'https://pub-417b8147259c4472ab0f43e44681d434.r2.dev/portfolio/lowwhiskey-cards/lowwhiskey-card_home.webp',

    githubUrl: 'https://github.com/therealrawat/lowwhiskey-cards',
  },
  {
    id: 'immoral-combat',
    title: 'Immoral Combat',
    platform: 'Playable in browser',
    category: 'Games',
    tag: '3D WebGL',
    liveUrl: 'https://immoral-combat.netlify.app/',
    imageUrl: 'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ic1.png',
  },
];

function GalleryTile({ item }: { item: ShowcaseItem }) {
  return (
    <VStack gap={3} hAlign="stretch">
      <ClickableCard
        label={`Open ${item.title}`}
        href={item.liveUrl ?? item.githubUrl}
        target="_blank"
        padding={0}
        width="100%"
        variant="muted"
        elevation="low"
      >
        <AspectRatio ratio={16 / 9} fit="cover">
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.title} loading="lazy" />
          ) : (
            <Center width="100%" height="100%" padding={6}>
              <VStack gap={1} hAlign="center">
                <Text type="large" weight="bold" justify="center">
                  {item.title}
                </Text>
                {item.tag && (
                  <Text type="supporting" size="xsm" color="secondary" justify="center">
                    {item.tag}
                  </Text>
                )}
              </VStack>
            </Center>
          )}
        </AspectRatio>
      </ClickableCard>

      <VStack gap={1} hAlign="center">
        <HStack gap={2} vAlign="center" hAlign="center">
          <Heading level={2} justify="center">
            {item.title}
          </Heading>
          {item.tag && <Token label={item.tag} size="sm" />}
        </HStack>

        <Text type="supporting" size="sm" color="secondary" justify="center">
          {item.platform}
        </Text>
      </VStack>

      <HStack gap={2} hAlign="center" wrap="wrap">
        {item.liveUrl && (
          <Button
            label="Play"
            variant="secondary"
            size="sm"
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            endContent={<Icon icon={ArrowUpRight} size="sm" />}
          />
        )}
        {item.itchUrl && (
          <Button
            label="itch.io"
            variant="secondary"
            size="sm"
            href={item.itchUrl}
            target="_blank"
            rel="noopener noreferrer"
            endContent={<Icon icon={ArrowUpRight} size="sm" />}
          />
        )}
        {item.githubUrl && (
          <Button
            label="GitHub"
            variant="secondary"
            size="sm"
            href={item.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            endContent={<Icon icon={ArrowUpRight} size="sm" />}
          />
        )}
      </HStack>
    </VStack>
  );
}

export default function PlaygroundPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const counts = useMemo(
    () => ({
      All: SHOWCASE_ITEMS.length,
      Games: SHOWCASE_ITEMS.filter((item) => item.category === 'Games').length,
      Components: SHOWCASE_ITEMS.filter((item) => item.category === 'Components').length,
    }),
    [],
  );

  const visibleItems = useMemo(
    () =>
      activeCategory === 'All'
        ? SHOWCASE_ITEMS
        : SHOWCASE_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  return (
    <Layout
      height="auto"
      content={
        <LayoutContent role="main" padding={8}>
          <Center axis="horizontal" paddingBlockStart={6}>
            <VStack gap={8} maxWidth={1024} width="100%" paddingBlockStart={10} paddingBlockEnd={8}>
              <Section variant="transparent" padding={0} paddingBlockStart={10}>
                <VStack gap={4} hAlign="center">

                  <VStack gap={2} hAlign="center">
                    <Heading level={1} type="display-2" justify="center">
                      Playground
                    </Heading>
                    <Text type="body" color="secondary" justify="center">
                      Browser games and custom UI components.
                    </Text>
                  </VStack>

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
                </VStack>
              </Section>

              {visibleItems.length === 0 ? (
                <Center paddingBlock={10}>
                  <EmptyState
                    title="No components yet"
                    description="Custom UI components you build will appear here."
                    actions={
                      <Button
                        label="View games"
                        variant="secondary"
                        size="sm"
                        onClick={() => setActiveCategory('Games')}
                      />
                    }
                  />
                </Center>
              ) : (
                <Grid columns={{ minWidth: 280, max: 3, repeat: 'fit' }} gap={6} width="100%">
                  {visibleItems.map((item) => (
                    <GalleryTile key={item.id} item={item} />
                  ))}
                </Grid>
              )}
            </VStack>
          </Center>
        </LayoutContent>
      }
    />
  );
}
