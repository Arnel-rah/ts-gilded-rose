const AGED_BRIE_ITEM_NAME = 'Aged Brie';
const BACKSTAGE_PASS_ITEM_NAME = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED_ITEM_PREFIX = 'Conjured ';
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
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    this.updateQualityBeforeSellDate(item);
    this.decreaseSellIn(item);
    this.updateQualityAfterSellDate(item);
  }

  private updateQualityBeforeSellDate(item: Item): void {
    switch (item.name) {
      case AGED_BRIE_ITEM_NAME:
        this.increaseQuality(item);
        break;
      case BACKSTAGE_PASS_ITEM_NAME:
        this.updateBackstagePassQuality(item);
        break;
      case SULFURAS_ITEM_NAME:
        break;
      default:
        this.decreaseQualityForItem(item);
    }
  }

  private updateBackstagePassQuality(item: Item): void {
    this.increaseQuality(item);
    if (item.sellIn < BACKSTAGE_PASS_SECOND_BONUS_SELL_IN_LIMIT) {
      this.increaseQuality(item);
    }
    if (item.sellIn < BACKSTAGE_PASS_THIRD_BONUS_SELL_IN_LIMIT) {
      this.increaseQuality(item);
    }
  }

  private decreaseSellIn(item: Item): void {
    switch (item.name) {
      case SULFURAS_ITEM_NAME:
        break;
      default:
        item.sellIn = item.sellIn - SELL_IN_DECREASE;
    }
  }

  private updateQualityAfterSellDate(item: Item): void {
    if (item.sellIn < SELL_DATE_PASSED_THRESHOLD) {
      switch (item.name) {
        case AGED_BRIE_ITEM_NAME:
          this.increaseQuality(item);
          break;
        case BACKSTAGE_PASS_ITEM_NAME:
          item.quality = item.quality - item.quality;
          break;
        case SULFURAS_ITEM_NAME:
          break;
        default:
          this.decreaseQualityForItem(item);
      }
    }
  }

  private decreaseQualityForItem(item: Item): void {
    this.decreaseQuality(item);
    if (item.name.startsWith(CONJURED_ITEM_PREFIX)) {
      this.decreaseQuality(item);
    }
  }

  private increaseQuality(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + QUALITY_INCREASE;
    }
  }

  private decreaseQuality(item: Item): void {
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - QUALITY_DECREASE;
    }
  }
}
