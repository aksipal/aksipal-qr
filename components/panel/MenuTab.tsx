'use client'

import { useState } from 'react'
import {
  ChevronDown,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  GripVertical,
} from 'lucide-react'
import type { ItemTag, MenuCategory, MenuItem } from '@/lib/types'
import { tagLabels } from '@/lib/i18n'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/cn'
import { FormField, TextInput, TextArea, PriceInput, PanelToggle, IconButton } from './fields'

const ALL_TAGS: ItemTag[] = [
  'popüler',
  'şefin önerisi',
  'yeni',
  'vejetaryen',
  'vegan',
  'glutensiz',
  'acı',
]

export interface MenuActions {
  addCategory: () => void
  updateCategory: (id: string, partial: Partial<MenuCategory>) => void
  deleteCategory: (id: string) => void
  moveCategory: (id: string, dir: -1 | 1) => void
  addItem: (categoryId: string) => void
  updateItem: (id: string, partial: Partial<MenuItem>) => void
  deleteItem: (id: string) => void
  moveItem: (id: string, dir: -1 | 1) => void
}

export function MenuTab({
  categories,
  items,
  currencySymbol,
  actions,
}: {
  categories: MenuCategory[]
  items: MenuItem[]
  currencySymbol: string
  actions: MenuActions
}) {
  const [openCat, setOpenCat] = useState<string | null>(categories[0]?.id ?? null)

  return (
    <div className="space-y-3">
      {categories.map((cat, idx) => {
        const catItems = items.filter((it) => it.categoryId === cat.id)
        const isOpen = openCat === cat.id
        return (
          <div key={cat.id} className="surface-card overflow-hidden rounded-lg">
            <div className="flex items-center gap-2 px-3 py-2.5">
              <GripVertical className="h-4 w-4 shrink-0 text-muted/50" />
              <button
                onClick={() => setOpenCat(isOpen ? null : cat.id)}
                className="flex min-w-0 flex-1 items-center gap-2 text-left"
              >
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-muted transition-transform',
                    isOpen && 'rotate-180',
                  )}
                />
                <span className="truncate font-display text-[15.5px] font-medium text-ink">
                  {cat.name.tr || 'Yeni Kategori'}
                </span>
                <span className="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 text-[11px] tabular text-muted">
                  {catItems.length}
                </span>
              </button>
              <IconButton
                onClick={() => actions.moveCategory(cat.id, -1)}
                disabled={idx === 0}
                aria-label="Yukarı taşı"
              >
                <ArrowUp className="h-4 w-4" />
              </IconButton>
              <IconButton
                onClick={() => actions.moveCategory(cat.id, 1)}
                disabled={idx === categories.length - 1}
                aria-label="Aşağı taşı"
              >
                <ArrowDown className="h-4 w-4" />
              </IconButton>
              <IconButton
                onClick={() => actions.deleteCategory(cat.id)}
                aria-label="Kategoriyi sil"
                className="hover:border-accent-2/40 hover:text-accent-2"
              >
                <Trash2 className="h-4 w-4" />
              </IconButton>
            </div>

            {isOpen && (
              <div className="border-t border-border bg-surface-2/30 p-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <FormField label="Kategori adı (TR)">
                    <TextInput
                      value={cat.name.tr}
                      onChange={(e) =>
                        actions.updateCategory(cat.id, {
                          name: { ...cat.name, tr: e.target.value },
                        })
                      }
                    />
                  </FormField>
                  <FormField label="Category name (EN)">
                    <TextInput
                      value={cat.name.en}
                      onChange={(e) =>
                        actions.updateCategory(cat.id, {
                          name: { ...cat.name, en: e.target.value },
                        })
                      }
                    />
                  </FormField>
                </div>

                <div className="mt-4 space-y-2">
                  {catItems.map((item, itemIdx) => (
                    <ItemEditor
                      key={item.id}
                      item={item}
                      currencySymbol={currencySymbol}
                      isFirst={itemIdx === 0}
                      isLast={itemIdx === catItems.length - 1}
                      actions={actions}
                    />
                  ))}
                </div>

                <button
                  onClick={() => actions.addItem(cat.id)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-sm border border-dashed border-border-strong bg-surface-2/50 py-2.5 text-[13.5px] font-medium text-muted transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <Plus className="h-4 w-4" /> Ürün ekle
                </button>
              </div>
            )}
          </div>
        )
      })}

      <button
        onClick={actions.addCategory}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border-strong bg-surface/40 py-3.5 text-[14px] font-medium text-muted transition-colors hover:border-accent/40 hover:text-accent"
      >
        <Plus className="h-4 w-4" /> Kategori ekle
      </button>
    </div>
  )
}

function ItemEditor({
  item,
  currencySymbol,
  isFirst,
  isLast,
  actions,
}: {
  item: MenuItem
  currencySymbol: string
  isFirst: boolean
  isLast: boolean
  actions: MenuActions
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="overflow-hidden rounded-md border border-border bg-bg/40">
      <div className="flex items-center gap-2 px-3 py-2">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          <ChevronDown
            className={cn('h-3.5 w-3.5 shrink-0 text-muted transition-transform', open && 'rotate-180')}
          />
          <span
            className={cn(
              'truncate text-[13.5px] font-medium text-ink',
              item.soldOut && 'text-muted line-through',
            )}
          >
            {item.name.tr || 'Yeni ürün'}
          </span>
        </button>
        <span className="shrink-0 font-mono text-[12.5px] tabular text-muted">
          {formatPrice(item.price, currencySymbol)}
        </span>
        <IconButton onClick={() => actions.moveItem(item.id, -1)} disabled={isFirst} aria-label="Yukarı">
          <ArrowUp className="h-3.5 w-3.5" />
        </IconButton>
        <IconButton onClick={() => actions.moveItem(item.id, 1)} disabled={isLast} aria-label="Aşağı">
          <ArrowDown className="h-3.5 w-3.5" />
        </IconButton>
        <IconButton
          onClick={() => actions.deleteItem(item.id)}
          aria-label="Ürünü sil"
          className="hover:border-accent-2/40 hover:text-accent-2"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </IconButton>
      </div>

      {open && (
        <div className="space-y-3 border-t border-border p-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FormField label="Ad (TR)">
              <TextInput
                value={item.name.tr}
                onChange={(e) =>
                  actions.updateItem(item.id, { name: { ...item.name, tr: e.target.value } })
                }
              />
            </FormField>
            <FormField label="Name (EN)">
              <TextInput
                value={item.name.en}
                onChange={(e) =>
                  actions.updateItem(item.id, { name: { ...item.name, en: e.target.value } })
                }
              />
            </FormField>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FormField label="Açıklama (TR)">
              <TextArea
                value={item.desc.tr}
                onChange={(e) =>
                  actions.updateItem(item.id, { desc: { ...item.desc, tr: e.target.value } })
                }
              />
            </FormField>
            <FormField label="Description (EN)">
              <TextArea
                value={item.desc.en}
                onChange={(e) =>
                  actions.updateItem(item.id, { desc: { ...item.desc, en: e.target.value } })
                }
              />
            </FormField>
          </div>

          <div className="flex flex-wrap items-end gap-4">
            <FormField label="Fiyat" className="w-32">
              <PriceInput
                value={item.price}
                symbol={currencySymbol}
                onChange={(v) => actions.updateItem(item.id, { price: v })}
              />
            </FormField>
            <label className="flex items-center gap-2.5 pb-2.5 text-[13.5px] text-ink">
              <PanelToggle
                checked={!!item.soldOut}
                onChange={(v) => actions.updateItem(item.id, { soldOut: v })}
                label="Tükendi"
              />
              Tükendi
            </label>
            <label className="flex items-center gap-2.5 pb-2.5 text-[13.5px] text-ink">
              <PanelToggle
                checked={!!item.photo}
                onChange={(v) => actions.updateItem(item.id, { photo: v })}
                label="Görsel göster"
              />
              Görsel
            </label>
          </div>

          <FormField label="Etiketler">
            <div className="flex flex-wrap gap-1.5">
              {ALL_TAGS.map((tag) => {
                const active = item.tags.includes(tag)
                return (
                  <button
                    key={tag}
                    onClick={() => {
                      const next = active
                        ? item.tags.filter((t) => t !== tag)
                        : [...item.tags, tag]
                      actions.updateItem(item.id, { tags: next })
                    }}
                    className={cn(
                      'rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors',
                      active
                        ? 'bg-accent/15 text-accent ring-1 ring-inset ring-accent/30'
                        : 'bg-surface-2 text-muted ring-1 ring-inset ring-border hover:text-ink',
                    )}
                  >
                    {tagLabels[tag].tr}
                  </button>
                )
              })}
            </div>
          </FormField>
        </div>
      )}
    </div>
  )
}
