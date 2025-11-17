import { defineStore } from 'pinia'
import Fuse from 'fuse.js'

export const useCatalog = defineStore('catalog', {
    state: () => ({
        // 原始資料
        heroes: [],
        news: [],
        skills: [],

        // 索引器
        fuse: null,

        // UI 狀態（搜尋&篩選）
        q: '',                          // 搜尋框文字
        pickedSkills: new Set(),        // 勾選技能效果
        pickedRarities: new Set(),      // 初始星級
        pickedElements: new Set(),      // 屬性
        pickedRoles: new Set(),         // 職業

        // 自動完成下拉
        openSuggest: false,
    }),
    getters: {
        // 依條件濾出（文字搜尋 + 三大標籤 + 技能核取）
        filtered(state) {
            let base = state.heroes

            // 三大標籤
            if (state.pickedRarities.size) {
                base = base.filter(h => state.pickedRarities.has(h.rarity))
            }
            if (state.pickedElements.size) {
                base = base.filter(h => state.pickedElements.has(h.element))
            }
            if (state.pickedRoles.size) {
                base = base.filter(h => state.pickedRoles.has(h.role))
            }

            // 技能效果（需同時包含所有被勾選的效果）
            if (state.pickedSkills.size) {
                base = base.filter(h => [...state.pickedSkills].every(t => h.skillTags.includes(t)))
            }

            // 文字搜尋（名稱 / 別名 / 技能標籤）
            if (state.q.trim() && state.fuse) {
                const set = new Set(base.map(h => h.id))
                return state.fuse.search(state.q).map(r => r.item).filter(h => set.has(h.id))
            }
            return base
        },
        // 建議清單（名稱 + 別名 + 標籤）
        suggestions(state) {
            if (!state.q.trim()) return []
            const pool = new Set()
            // 名稱/別名
            state.heroes.forEach(h => {
                if (h.name.includes(state.q)) pool.add(h.name)
                    (h.alias || []).forEach(a => { if (a.includes(state.q)) pool.add(a) })
            })
            // 技能標籤
            state.skills.forEach(s => { if (s.label.includes(state.q)) pool.add(s.label) })
            return [...pool].slice(0, 8)
        }
    },
    actions: {
        async bootstrap() {
            const [heroes, news, skills] = await Promise.all([
                fetch('/data/heroes/index.json').then(r => r.json()),
                fetch('/data/news.json').then(r => r.json()),
                fetch('/data/skills.json').then(r => r.json()),
            ])
            this.heroes = heroes
            this.news = news
            this.skills = skills
            this.fuse = new Fuse(heroes, {
                keys: [
                    { name: 'name', weight: 0.5 },
                    { name: 'alias', weight: 0.2 },
                    { name: 'skillTags', weight: 0.3 },
                ],
                threshold: 0.35,
                ignoreLocation: true,
            })
        },
        toggle(setName, value) {
            const set = this[setName]
            set.has(value) ? set.delete(value) : set.add(value)
        },
        clearFilters() {
            this.pickedSkills.clear()
            this.pickedRarities.clear()
            this.pickedElements.clear()
            this.pickedRoles.clear()
        },
    }
})
