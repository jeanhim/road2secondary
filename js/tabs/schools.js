/* ==========================================================================
   Tab 4 — Target Secondary Schools (Agent 04)
   ========================================================================== */

import { getState, getSeedData, saveState, SCHOOLS_SEED_VERSION } from '../core/store.js';
import { escapeHtml } from '../core/utils.js';
import { openModal, closeModal, showToast } from '../core/ui.js';
import { tr, tText, tEnum, tSchoolType, isEnglish } from '../core/i18n.js';

let schoolViewMode = 'cards';
let schoolMoiFilter = 'all';
let schoolDistrictFilter = 'all';
let schoolSearchQuery = '';

function matchesSchoolSearch(sch, query) {
  if (!query) return true;
  const hay = [
    sch.name,
    sch.englishName,
    sch.district,
    sch.schoolType,
    sch.moi,
    sch.moiNote,
    sch.features,
    sch.mottoVision,
    sch.extracurriculars,
    sch.facilities,
    sch.ethosReligion,
    sch.interviewNotes
  ].map(v => String(v || '').toLowerCase()).join(' ');
  return hay.includes(query);
}

export function renderSchools() {
  const state = getState();
  const cardsContainer = document.getElementById('schools-cards-container');
  const tableContainer = document.getElementById('schools-table-container');
  const countEl = document.getElementById('schools-result-count');
  if (!cardsContainer || !tableContainer) return;

  const q = schoolSearchQuery.trim().toLowerCase();
  const filtered = state.schools.filter(sch => {
    if (schoolMoiFilter !== 'all' && sch.moi !== schoolMoiFilter) return false;
    if (schoolDistrictFilter !== 'all' && sch.district !== schoolDistrictFilter) return false;
    if (!matchesSchoolSearch(sch, q)) return false;
    return true;
  });

  if (countEl) {
    countEl.textContent = tr(
      `顯示 ${filtered.length} / ${state.schools.length} 間`,
      `Showing ${filtered.length} / ${state.schools.length}`
    );
  }

  cardsContainer.classList.toggle('hidden', schoolViewMode !== 'cards');
  tableContainer.classList.toggle('hidden', schoolViewMode !== 'table');

  const enMode = isEnglish();

  if (schoolViewMode === 'cards') {
    cardsContainer.innerHTML = '';
    if (filtered.length === 0) {
      cardsContainer.innerHTML = `<div class="empty-state">${escapeHtml(tr('此篩選條件下未有學校，點擊上方「+ 新增目標中學」加入心儀學校！', 'No schools match these filters. Tap "+ Add Target School" above to add one!'))}</div>`;
      return;
    }

    filtered.forEach(sch => {
      const primaryTitle = enMode ? (sch.englishName || sch.name) : tText(sch.name);
      const secondaryTitle = enMode ? (sch.englishName ? sch.name : '') : (sch.englishName || '');
      const formatsHtml = (sch.interviewFormat || [])
        .map(f => `<span class="badge badge-mint">${escapeHtml(tEnum('interviewFormat', f))}</span>`)
        .join('');
      const card = document.createElement('article');
      card.className = 'school-card';
      const researchFields = [
        { label: tr('申請中學原因', 'Why Apply'), value: sch.whyThisSchool },
        { label: tr('蒐集途徑', 'Research Sources'), value: sch.researchSources },
        { label: tr('辦學理念與校訓', 'Motto & Vision'), value: sch.mottoVision },
        { label: tr('課程特色', 'Programme Highlights'), value: sch.features },
        { label: tr('課外活動與校隊', 'Clubs & Teams'), value: sch.extracurriculars },
        { label: tr('校園設施', 'Campus Facilities'), value: sch.facilities },
        { label: tr('師生關係', 'Teacher-Student Bond'), value: sch.teacherStudentRelation },
        { label: tr('校風與宗教背景', 'Ethos & Religion'), value: sch.ethosReligion }
      ];
      const filledCount = researchFields.filter(f => String(f.value || '').trim()).length;
      const researchItemsHtml = researchFields.map(f => `
        <div class="school-research-item">
          <span class="school-research-lbl">${escapeHtml(f.label)}</span>
          <span class="school-research-val">${escapeHtml(tText(String(f.value || '').trim()) || tr('待補填', 'Not filled'))}</span>
        </div>
      `).join('');

      card.innerHTML = `
        <div class="school-card-head">
          <div>
            <h3 class="school-name">${escapeHtml(primaryTitle)}</h3>
            ${secondaryTitle ? `<div class="school-en-name">${escapeHtml(secondaryTitle)}</div>` : ''}
          </div>
          <span class="badge badge-forest">${escapeHtml(sch.moi === '中英並重' ? tr('中英並重', 'Bilingual') : sch.moi)}</span>
        </div>
        <div class="school-meta-row">
          ${sch.district ? `<span class="badge badge-amber">📍 ${escapeHtml(tEnum('district', sch.district))}</span>` : ''}
          ${sch.schoolType ? `<span class="badge badge-mint">${escapeHtml(tSchoolType(sch.schoolType))}</span>` : ''}
          ${formatsHtml}
        </div>
        <div class="school-detail-block">
          <strong>${escapeHtml(tr('辦學特色與課程亮點', 'Programme Highlights'))}</strong>
          <span>${escapeHtml(tText(sch.features) || tr('暫未填寫', 'Not provided'))}</span>
        </div>
        ${sch.interviewNotes ? `
        <div class="school-detail-block">
          <strong>${escapeHtml(tr('面試觀察重點', 'Interview Notes'))}</strong>
          <span>${escapeHtml(tText(sch.interviewNotes))}</span>
        </div>` : ''}
        <details class="school-research-drawer">
          <summary>${escapeHtml(tr(`🔎 目標中學 8 項深度資料蒐集表（已填 ${filledCount} / 8 項）`, `🔎 8-Point Research Checklist (${filledCount} / 8 filled)`))}</summary>
          <div class="school-research-grid">${researchItemsHtml}</div>
          <div class="school-research-actions">
            <button type="button" class="btn btn-soft btn-sm btn-fill-research">${escapeHtml(tr('✏️ 補填／編輯 8 項資料', '✏️ Edit 8-Point Notes'))}</button>
          </div>
        </details>
        <div class="school-why-box">
          <label>${escapeHtml(tr('💬 為什麼選讀本校（可直接編輯筆記）', '💬 Why This School? (editable note)'))}</label>
          <textarea class="textarea school-why-textarea">${escapeHtml(tText(sch.whyThisSchool || ''))}</textarea>
        </div>
        <div class="school-card-footer">
          <button type="button" class="btn btn-outline btn-sm btn-edit-school">${escapeHtml(tr('✏️ 編輯資料', '✏️ Edit'))}</button>
          <button type="button" class="btn btn-danger-ghost btn-sm btn-delete-school">${escapeHtml(tr('刪除', 'Delete'))}</button>
        </div>
      `;

      card.querySelector('.school-why-textarea').addEventListener('input', e => {
        const target = state.schools.find(s => s.id === sch.id);
        if (target) {
          target.whyThisSchool = e.target.value;
          saveState();
        }
      });

      card.querySelector('.btn-fill-research')?.addEventListener('click', () => openSchoolModal(sch));
      card.querySelector('.btn-edit-school').addEventListener('click', () => openSchoolModal(sch));
      card.querySelector('.btn-delete-school').addEventListener('click', () => {
        if (!confirm(tr(`確定要從清單移除「${sch.name}」嗎？`, `Remove "${sch.englishName || sch.name}" from your list?`))) return;
        state.schools = state.schools.filter(s => s.id !== sch.id);
        saveState();
        renderSchools();
        showToast(tr('已移除該學校紀錄', 'School removed.'));
      });

      cardsContainer.appendChild(card);
    });
  } else {
    if (filtered.length === 0) {
      tableContainer.innerHTML = `<div class="empty-state">${escapeHtml(tr('此篩選條件下未有學校。', 'No schools match these filters.'))}</div>`;
      return;
    }
    const rowsHtml = filtered.map(sch => {
      const primaryTitle = enMode ? (sch.englishName || sch.name) : tText(sch.name);
      const secondaryTitle = enMode ? (sch.englishName ? sch.name : '') : (sch.englishName || '');
      const moiLabel = sch.moi === '中英並重' ? tr('中英並重', 'Bilingual') : sch.moi;
      return `
      <tr>
        <td>
          <strong>${escapeHtml(primaryTitle)}</strong>
          ${secondaryTitle ? `<div class="helper-text">${escapeHtml(secondaryTitle)}</div>` : ''}
        </td>
        <td>${escapeHtml(tEnum('district', sch.district) || '-')}<br><span class="helper-text">${escapeHtml(tSchoolType(sch.schoolType || ''))}</span></td>
        <td><span class="badge badge-forest">${escapeHtml(moiLabel)}</span></td>
        <td>${escapeHtml(tText(sch.features) || '-')}</td>
        <td>${(sch.interviewFormat || []).map(f => `<span class="badge badge-mint">${escapeHtml(tEnum('interviewFormat', f))}</span>`).join(' ')}</td>
        <td>${escapeHtml(tText(sch.whyThisSchool) || '-')}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm table-edit-btn" data-sch-id="${escapeHtml(sch.id)}">${escapeHtml(tr('編輯', 'Edit'))}</button>
        </td>
      </tr>
    `;
    }).join('');

    tableContainer.innerHTML = `
      <table class="schools-table">
        <thead>
          <tr>
            <th>${escapeHtml(tr('學校名稱', 'School'))}</th>
            <th>${escapeHtml(tr('地區 / 類別', 'District / Type'))}</th>
            <th>${escapeHtml(tr('教學語言', 'MOI'))}</th>
            <th>${escapeHtml(tr('辦學特色', 'Highlights'))}</th>
            <th>${escapeHtml(tr('面試形式', 'Formats'))}</th>
            <th>${escapeHtml(tr('為什麼選讀本校筆記', 'Why This School'))}</th>
            <th>${escapeHtml(tr('操作', 'Action'))}</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;

    tableContainer.querySelectorAll('.table-edit-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sch = state.schools.find(s => s.id === btn.dataset.schId);
        if (sch) openSchoolModal(sch);
      });
    });
  }
}

export function openSchoolModal(school = null) {
  document.getElementById('school-edit-id').value = school ? school.id : '';
  document.getElementById('school-modal-title').textContent = school
    ? tr(`✏️ 編輯：${school.name}`, `✏️ Edit: ${school.englishName || school.name}`)
    : tr('🏫 新增目標中學', '🏫 Add Target School');
  document.getElementById('sch-name').value = school ? school.name : '';
  document.getElementById('sch-en-name').value = school ? (school.englishName || '') : '';
  document.getElementById('sch-district').value = school ? (school.district || '') : '';
  document.getElementById('sch-type').value = school ? (school.schoolType || '') : '';
  document.getElementById('sch-moi').value = school ? (school.moi || 'EMI') : 'EMI';
  document.getElementById('sch-features').value = school ? (school.features || '') : '';
  document.getElementById('sch-interview-notes').value = school ? (school.interviewNotes || '') : '';
  document.getElementById('sch-research-sources').value = school ? (school.researchSources || '') : '';
  document.getElementById('sch-motto-vision').value = school ? (school.mottoVision || '') : '';
  document.getElementById('sch-extracurriculars').value = school ? (school.extracurriculars || '') : '';
  document.getElementById('sch-facilities').value = school ? (school.facilities || '') : '';
  document.getElementById('sch-teacher-student').value = school ? (school.teacherStudentRelation || '') : '';
  document.getElementById('sch-ethos-religion').value = school ? (school.ethosReligion || '') : '';
  document.getElementById('sch-why').value = school ? (school.whyThisSchool || '') : '';

  const formats = school && Array.isArray(school.interviewFormat) ? school.interviewFormat : ['個人面試'];
  document.querySelectorAll('#sch-format-group input[type="checkbox"]').forEach(cb => {
    cb.checked = formats.includes(cb.value);
  });

  openModal('school-modal');
}

export function setupSchools() {
  document.querySelectorAll('#school-moi-filter .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      schoolMoiFilter = btn.dataset.moi;
      document.querySelectorAll('#school-moi-filter .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderSchools();
    });
  });

  document.querySelectorAll('#school-view-toggle .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      schoolViewMode = btn.dataset.view;
      document.querySelectorAll('#school-view-toggle .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderSchools();
    });
  });

  document.querySelectorAll('#school-district-filter .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      schoolDistrictFilter = btn.dataset.district;
      document.querySelectorAll('#school-district-filter .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderSchools();
    });
  });

  document.getElementById('school-search-input')?.addEventListener('input', e => {
    schoolSearchQuery = e.target.value;
    renderSchools();
  });

  document.getElementById('btn-add-school')?.addEventListener('click', () => openSchoolModal(null));

  document.getElementById('btn-reset-schools')?.addEventListener('click', () => {
    const seedData = getSeedData();
    const defaultSchools = seedData.schools.schools || [];
    const count = defaultSchools.length;
    if (!confirm(tr(`確定要還原預設的 ${count} 間目標中學資料嗎？（自訂新增的學校將會被預設清單取代）`, `Restore the ${count} default target schools? Custom added schools will be replaced.`))) return;
    const state = getState();
    state.schools = structuredClone(defaultSchools);
    state.schoolsSeedVersion = SCHOOLS_SEED_VERSION;
    schoolMoiFilter = 'all';
    schoolDistrictFilter = 'all';
    schoolSearchQuery = '';
    document.querySelectorAll('#school-moi-filter .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.moi === 'all'));
    document.querySelectorAll('#school-district-filter .pill-btn').forEach(b => b.classList.toggle('active', b.dataset.district === 'all'));
    const searchInput = document.getElementById('school-search-input');
    if (searchInput) searchInput.value = '';
    saveState();
    renderSchools();
    showToast(tr(`已還原預設 ${count} 間目標中學！`, `Restored ${count} default schools!`));
  });

  document.getElementById('school-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const state = getState();
    const editId = document.getElementById('school-edit-id').value;
    const formats = Array.from(document.querySelectorAll('#sch-format-group input[type="checkbox"]:checked')).map(cb => cb.value);

    const existing = editId ? state.schools.find(s => s.id === editId) : null;
    const schoolData = {
      ...(existing || {}),
      id: editId || `sch-${Date.now()}`,
      name: document.getElementById('sch-name').value.trim(),
      englishName: document.getElementById('sch-en-name').value.trim(),
      district: document.getElementById('sch-district').value.trim(),
      schoolType: document.getElementById('sch-type').value.trim(),
      moi: document.getElementById('sch-moi').value,
      features: document.getElementById('sch-features').value.trim(),
      interviewFormat: formats.length ? formats : ['個人面試'],
      interviewNotes: document.getElementById('sch-interview-notes').value.trim(),
      researchSources: document.getElementById('sch-research-sources').value.trim(),
      mottoVision: document.getElementById('sch-motto-vision').value.trim(),
      extracurriculars: document.getElementById('sch-extracurriculars').value.trim(),
      facilities: document.getElementById('sch-facilities').value.trim(),
      teacherStudentRelation: document.getElementById('sch-teacher-student').value.trim(),
      ethosReligion: document.getElementById('sch-ethos-religion').value.trim(),
      whyThisSchool: document.getElementById('sch-why').value.trim()
    };

    if (!schoolData.name) return;

    if (editId) {
      const idx = state.schools.findIndex(s => s.id === editId);
      if (idx >= 0) state.schools[idx] = schoolData;
    } else {
      state.schools.push(schoolData);
    }

    saveState();
    renderSchools();
    closeModal('school-modal');
    showToast(editId ? tr('已更新學校資料！', 'School updated!') : tr('已新增目標中學！', 'Target school added!'));
  });
}

export const schoolsTab = {
  id: 'schools',
  init: setupSchools,
  render: renderSchools
};
