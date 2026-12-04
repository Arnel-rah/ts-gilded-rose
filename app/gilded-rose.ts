const AGED_BRIE_ITEM_NAME = 'Aged Brie';
const BACKSTAGE_PASS_ITEM_NAME = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS_ITEM_NAME = 'Sulfuras, Hand of Ragnaros';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const QUALITY_INCREASE = 1;
const QUALITY_DECREASE = 1;
const SELL_IN_DECREASE = 1;
const SELL_DATE_PASSED_THRESHOLD = 0;
const BACKSTAGE_PASS_SECOND_BONUS_SELL_IN_LIMIT = 11;
const BACKSTAGE_PASS_THIRD_BONUS_SELL_IN_LIMIT = 6;

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (item.name != AGED_BRIE_ITEM_NAME && item.name != BACKSTAGE_PASS_ITEM_NAME) {
        if (item.quality > MIN_QUALITY) {
          if (item.name != SULFURAS_ITEM_NAME) {
            item.quality = item.quality - QUALITY_DECREASE
          }
        }
      } else {
        if (item.quality < MAX_QUALITY) {
          item.quality = item.quality + QUALITY_INCREASE;
          if (item.name == BACKSTAGE_PASS_ITEM_NAME) {
            if (item.sellIn < BACKSTAGE_PASS_SECOND_BONUS_SELL_IN_LIMIT) {
              if (item.quality < MAX_QUALITY) {
                item.quality = item.quality + QUALITY_INCREASE;
              }
            }
            if (item.sellIn < BACKSTAGE_PASS_THIRD_BONUS_SELL_IN_LIMIT) {
              if (item.quality < MAX_QUALITY) {
                item.quality = item.quality + QUALITY_INCREASE;
              }
            }
          }
        }
      }
      if (item.name != SULFURAS_ITEM_NAME) {
        item.sellIn = item.sellIn - SELL_IN_DECREASE;
      }
      if (item.sellIn < SELL_DATE_PASSED_THRESHOLD) {
        if (item.name != AGED_BRIE_ITEM_NAME) {
          if (item.name != BACKSTAGE_PASS_ITEM_NAME) {
            if (item.quality > MIN_QUALITY) {
              if (item.name != SULFURAS_ITEM_NAME) {
                item.quality = item.quality - QUALITY_DECREASE;
              }
            }
          } else {
            item.quality = item.quality - item.quality;
          }
        } else {
          if (item.quality < MAX_QUALITY) {
            item.quality = item.quality + QUALITY_INCREASE;
          }
        }
      }
    }

    return this.items;
  }
}
