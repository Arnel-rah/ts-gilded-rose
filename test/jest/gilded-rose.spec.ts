import { describe, expect, it } from '@jest/globals';
import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose characterization', () => {
  it.each([
    {
      description: 'ordinary items lose one quality before the sell date',
      name: 'Elixir of the Mongoose',
      sellIn: 10,
      quality: 20,
      expectedSellIn: 9,
      expectedQuality: 19,
    },
    {
      description: 'ordinary items lose two quality after the sell date',
      name: 'Elixir of the Mongoose',
      sellIn: 0,
      quality: 20,
      expectedSellIn: -1,
      expectedQuality: 18,
    },
    {
      description: 'quality never drops below zero',
      name: 'Elixir of the Mongoose',
      sellIn: 5,
      quality: 0,
      expectedSellIn: 4,
      expectedQuality: 0,
    },
    {
      description: 'Aged Brie gains one quality before the sell date',
      name: 'Aged Brie',
      sellIn: 2,
      quality: 0,
      expectedSellIn: 1,
      expectedQuality: 1,
    },
    {
      description: 'Aged Brie gains two quality after the sell date',
      name: 'Aged Brie',
      sellIn: 0,
      quality: 48,
      expectedSellIn: -1,
      expectedQuality: 50,
    },
    {
      description: 'quality never exceeds fifty',
      name: 'Aged Brie',
      sellIn: 2,
      quality: 50,
      expectedSellIn: 1,
      expectedQuality: 50,
    },
    {
      description: 'Backstage passes gain one quality more than ten days before the concert',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 11,
      quality: 20,
      expectedSellIn: 10,
      expectedQuality: 21,
    },
    {
      description: 'Backstage passes gain two quality at ten days',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 10,
      quality: 20,
      expectedSellIn: 9,
      expectedQuality: 22,
    },
    {
      description: 'Backstage passes gain three quality at five days',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 5,
      quality: 20,
      expectedSellIn: 4,
      expectedQuality: 23,
    },
    {
      description: 'Backstage passes become worthless after the concert',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 0,
      quality: 20,
      expectedSellIn: -1,
      expectedQuality: 0,
    },
    {
      description: 'Backstage pass quality is capped at fifty',
      name: 'Backstage passes to a TAFKAL80ETC concert',
      sellIn: 5,
      quality: 49,
      expectedSellIn: 4,
      expectedQuality: 50,
    },
    {
      description: 'Sulfuras never changes',
      name: 'Sulfuras, Hand of Ragnaros',
      sellIn: 0,
      quality: 80,
      expectedSellIn: 0,
      expectedQuality: 80,
    },
    {
      description: 'Conjured items lose two quality before the sell date',
      name: 'Conjured Mana Cake',
      sellIn: 3,
      quality: 6,
      expectedSellIn: 2,
      expectedQuality: 4,
    },
    {
      description: 'Conjured items lose four quality after the sell date',
      name: 'Conjured Mana Cake',
      sellIn: 0,
      quality: 6,
      expectedSellIn: -1,
      expectedQuality: 2,
    },
    {
      description: 'Conjured quality never drops below zero',
      name: 'Conjured Mana Cake',
      sellIn: 3,
      quality: 1,
      expectedSellIn: 2,
      expectedQuality: 0,
    },
  ])('$description', ({ name, sellIn, quality, expectedSellIn, expectedQuality }) => {
    const item = new Item(name, sellIn, quality);
    const items = new GildedRose([item]).updateQuality();

    expect(items[0]).toEqual(
      new Item(name, expectedSellIn, expectedQuality),
    );
  });
});
