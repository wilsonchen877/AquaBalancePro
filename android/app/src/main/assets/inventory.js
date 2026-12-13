/**
 * Chemical Inventory Management
 */

const ChemicalCatalog = [
  {
    id: 'sodium_bicarbonate',
    nameZh: '小蘇打 (碳酸氫鈉 / Baking Soda)',
    nameEn: 'Sodium Bicarbonate (Baking Soda)',
    descZh: '拉升總鹼度 (TA) 的首選安全藥劑',
    descEn: 'Primary safe chemical to raise Total Alkalinity',
    defaultInStock: true,
  },
  {
    id: 'soda_ash',
    nameZh: '純鹼 (碳酸鈉 / Soda Ash)',
    nameEn: 'Soda Ash (Sodium Carbonate)',
    descZh: '快速拉升 pH 偏酸水質',
    descEn: 'Quickly raises low pH',
    defaultInStock: true,
  },
  {
    id: 'muriatic_acid',
    nameZh: '鹽酸 (31.45% Muriatic Acid)',
    nameEn: 'Muriatic Acid (31.45% HCl)',
    descZh: '強效降酸劑，調降過高 pH 與總鹼度',
    descEn: 'Liquid acid to lower high pH and TA',
    defaultInStock: true,
  },
  {
    id: 'dry_acid',
    nameZh: '乾燥酸 (硫酸氫鈉 93.2% / Dry Acid)',
    nameEn: 'Dry Acid (Sodium Bisulfate)',
    descZh: '顆粒狀降酸劑，溫水按摩池首選安全酸',
    descEn: 'Granular acid, safest for Hot Tubs & Spas',
    defaultInStock: false,
  },
  {
    id: 'calcium_chloride',
    nameZh: '氯化鈣 (77% Calcium Chloride)',
    nameEn: 'Calcium Chloride (77%)',
    descZh: '提升鈣硬度，防止水質侵蝕管線與池體',
    descEn: 'Raises Calcium Hardness to prevent corrosion',
    defaultInStock: true,
  },
  {
    id: 'cyanuric_acid',
    nameZh: '氰尿酸安定劑 (CYA / Stabilizer)',
    nameEn: 'Cyanuric Acid (Stabilizer)',
    descZh: '防止戶外陽光紫外線分解有效氯',
    descEn: 'Protects Free Chlorine from UV sunlight breakdown',
    defaultInStock: true,
  },
  {
    id: 'dichlor_56',
    nameZh: '二氯顆粒 (Dichlor 56% Chlorine)',
    nameEn: 'Dichlor Granules (56%)',
    descZh: '快速溶解的顆粒氯，按摩池常用 (含CYA)',
    descEn: 'Fast-dissolving chlorine granules for spas',
    defaultInStock: true,
  },
  {
    id: 'liquid_chlorine_10',
    nameZh: '液體漂白水 (次氯酸鈉 10% - 12.5%)',
    nameEn: 'Liquid Chlorine (Sodium Hypochlorite)',
    descZh: '純淨速效游離氯，不殘留 CYA 與鈣',
    descEn: 'Fast-acting chlorine with zero stabilizer buildup',
    defaultInStock: true,
  },
  {
    id: 'cal_hypo_65',
    nameZh: '次氯酸鈣 (漂白粉 Cal-Hypo 65%)',
    nameEn: 'Cal-Hypo (Calcium Hypochlorite 65%)',
    descZh: '高強度震盪消毒粉劑 (會增加鈣硬度)',
    descEn: 'Strong shock sanitizer (adds Calcium Hardness)',
    defaultInStock: false,
  },
  {
    id: 'bromine_granules',
    nameZh: '溴錠 / 溴粉 (BCDMH Bromine)',
    nameEn: 'Bromine Tablets / Granules (BCDMH)',
    descZh: '耐高溫長效消毒劑，按摩池與室內池專用',
    descEn: 'Heat-stable sanitizer for Spas & Indoor pools',
    defaultInStock: false,
  },
  {
    id: 'scale_inhibitor',
    nameZh: '水垢/金屬抑制劑 (Scale & Metal Inhibitor)',
    nameEn: 'Scale & Metal Inhibitor',
    descZh: '螯合鈣鎂離子，防止加熱器與噴嘴水垢結晶結石',
    descEn: 'Prevents calcium scaling and protects spa heaters',
    defaultInStock: true,
  },
  {
    id: 'mps_shock',
    nameZh: '無氯震盪劑 (MPS Non-Chlorine Shock)',
    nameEn: 'MPS Non-Chlorine Shock',
    descZh: '強效氧化水中有機物與結合氯，不殘留 CYA',
    descEn: 'Oxidizes organic contaminants without adding CYA',
    defaultInStock: false,
  },
  {
    id: 'clarifier',
    nameZh: '水質澄清劑 (Water Clarifier)',
    nameEn: 'Water Clarifier',
    descZh: '凝結微細懸浮雜質，快速使混濁池水變清澈',
    descEn: 'Coagulates tiny particles to restore sparkling water',
    defaultInStock: false,
  },
];

const InventoryManager = {
  loadInventory() {
    let saved = null;
    if (typeof AppStorage !== 'undefined' && AppStorage.getInventory) {
      saved = AppStorage.getInventory();
    } else {
      try {
        const raw = localStorage.getItem('aquabalance_inventory_v3');
        if (raw) saved = JSON.parse(raw);
      } catch (e) {}
    }
    if (!saved) {
      saved = {};
      ChemicalCatalog.forEach((chem) => {
        saved[chem.id] = { inStock: chem.defaultInStock };
      });
      if (typeof AppStorage !== 'undefined' && AppStorage.saveInventory) {
        AppStorage.saveInventory(saved);
      }
    }
    return saved;
  },

  toggleStock(id, inStock) {
    const inv = this.loadInventory();
    if (!inv[id]) inv[id] = {};
    inv[id].inStock = inStock;
    if (typeof AppStorage !== 'undefined' && AppStorage.saveInventory) {
      AppStorage.saveInventory(inv);
    }
  },

  renderInventoryUI(containerId, isZh) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const inventory = this.loadInventory();
    container.innerHTML = '';

    ChemicalCatalog.forEach((chem) => {
      const isOwned = inventory[chem.id]?.inStock || false;
      const itemEl = document.createElement('div');
      itemEl.className = `inventory-item ${isOwned ? 'in-stock' : ''}`;
      itemEl.innerHTML = `
        <input type="checkbox" class="inventory-checkbox" id="inv-${chem.id}" ${isOwned ? 'checked' : ''}>
        <div class="inventory-info">
          <h5>${isZh ? chem.nameZh : chem.nameEn}</h5>
          <p>${isZh ? chem.descZh : chem.descEn}</p>
        </div>
      `;

      itemEl.addEventListener('click', (e) => {
        const checkbox = itemEl.querySelector('input');
        if (e.target !== checkbox) {
          checkbox.checked = !checkbox.checked;
        }
        const state = checkbox.checked;
        itemEl.classList.toggle('in-stock', state);
        this.toggleStock(chem.id, state);
        // Refresh dosage prescription if currently rendered
        if (window.App && window.App.renderDosage) {
          window.App.renderDosage();
        }
      });

      container.appendChild(itemEl);
    });
  },
};
