# KẾ HOẠCH TRIỂN KHAI LEVEL 064 — "ĐỪNG MỞ CỬA" (PA_MakeFriend → Luna Playable)

> Nguồn: `D:\UnityProjects\PA_MakeFriend_V12\Assets\_Levels\Level_064\Prefabs\L_064.prefab` (+ `Sequence_Tub.prefab` là mẫu cho cả 10 bước)
> Đích: `E:\ProjectUnity\BMTP_V19` (gần như trống: `Scenes/`, `Editor/PlayableTools/PlayableCapture.cs`, `Resources/`, `SVC_Luna.asset`)
> UI dùng chung: `UIBrain.unitypackage` (Header / Footer / CTA, **có sẵn script điều khiển**)
> Tham chiếu hình thức: `Default Creative_unityads.html` (bản build Luna đã nén/obfuscate → chỉ dùng để mở trên trình duyệt so mắt, không trích được layout từ mã)
>
> Ký hiệu: ✅ = đã kiểm chứng từ file · ⚠️ = suy đoán, xác nhận khi chạy level gốc.

---

## 0. CHỐT YÊU CẦU (user, 2026-11-16)

| # | Quyết định |
|:-:|:--|
| 1 | Giữ **đủ 10 bước** |
| 2 | **Subtitle tiếng Anh ở dưới màn hình** (theo voice) |
| 3 | BGM + SFX lấy đúng file level gốc dùng trong `_Levels/_Shared/Sounds` (mục 3) |
| 4 | UIBrain có script điều khiển → dùng script của package, không viết lại Header/Footer/CTA |
| 5 | Hình thức tổng thể bám theo `Default Creative_unityads.html` |

---

## 1. BỐI CẢNH & NHÂN VẬT

- **Thoại intro** ✅ (`en.json` → `Text_Lv64_Intro`): *"Open the door. Why did you reject my confession?"*
- **Tình huống** ⚠️: Cậu trai (`Boy`) đứng ngoài cửa đòi vào; cô gái lần lượt kéo 10 món đồ trong phòng chồng lên nhau, rồi trèo lên chồng đồ (`Girl` dời dần theo `TransformList_GirlPos`). Đủ 10 món → Outro (Boy có clip `door_new_closed`).
- **Spine** ✅:
  - `Girl_Outro`: `Act 1` (idle loop), `Outro`, `Outro_Loop` — dùng `Girl_Outro_Material_OutsideMask` + `Sprite Mask`.
  - `Level_64_Brain 4`: `Act 1`, `Outro`, `Outro_Loop`.
  - `Boy`: `Act 1`, `door_new_closed`.
  - `Dog`: skin `all` (bị kéo đi thì đổi skin `no`), clip `Act 1`.

---

## 2. DANH SÁCH TƯƠNG TÁC — 10 BƯỚC, FREE ORDER ✅

**Cơ chế mỗi bước ✅** (từ `Sequence_Tub.prefab`, cả 10 `DragIn_*` là instance của prefab này):
```
DragIn_X (kéo vào Target_Girl)
 └ Parallel
    ├ PlayAudioClip           → Place_01_Wood.wav
    ├ SetPositionAtCurrentTransform → bật X_stacked, đặt tại TransformList[index]   (chồng theo THỨ TỰ KÉO)
    └ Sequence_MoveGirl
       └ MoveObjectToCurrentTransform → Girl di chuyển tới TransformList_GirlPos[index]
 └ IncreaseIndexOfList ×2     → index chồng ++ , index vị trí Girl ++
```
→ Món nào kéo trước thì nằm dưới, không có thứ tự bắt buộc.

| # | Item gốc | Sprite tĩnh / drag / stacked | Hint EN (prefab) |
|:-:|:--|:--|:--|
| 1 | `DragIn_Bin` | `trash_bin` / `trash_bin_drag` / `trash_stacked` | Drag the Trash Can to the Girl. |
| 2 | `DragIn_Tap` | `tap` / `tap_drag` / `tap_stacked` | Drag the Faucet to the Girl. |
| 3 | `DragIn_Cabinet` | `cabinet` / `cabinet_drag` / `cabinet_stacked` | Drag the Drawer to the Girl. |
| 4 | `DragIn_Chair` | `chair` / `chair_drag` / `chair_stacked` | Drag the Chair to the Girl. |
| 5 | `DragIn_Mirror` | `mirror` / `mirror_drag` / `mirror_stacked` | Drag the Mirror to the Girl. |
| 6 | `Sequence_Tub` | `bathtub` / `bathtub_drag` / `bathtub_stacked` | Drag the Bathtub to the Girl. |
| 7 | `DragIn_Dog` | Spine `Dog` (skin `all`→`no`) / — / `dog_sad_stacked` | Drag the Dog to the Girl. |
| 8 | `DragIn_Ac` | `AC_new` / `AC_new_opened_drag` / `AC_new_stacked` | Drag the Air Conditioner to the Girl. |
| 9 | `DragIn_Pot` | `tree` / `tree_drag` / `tree_stacked` | Drag the Plant Pot to the Girl. |
| 10 | `DragIn_Boiler` | `boiler` / `boiler_drag` / `boiler_stacked` | Drag the Water Heater to the Girl. |

- Mỗi món có **sprite riêng cho từng vị trí trong chồng**, nhưng vị trí lấy từ `TransformList[index]`, nên khi port giữ 1 mảng `stackSlots[10]` + 1 mảng `girlSlots[11]` (gốc có `p`…`p_13` ⚠️ — đếm lại khi dựng).
- Thả sai: item bay về chỗ cũ.
- **Tổng số bước để thắng: 10.**

---

## 3. ÂM THANH (đã tìm trong folder) ✅

| Vai trò | File (copy kèm `.meta`) | Nguồn xác nhận |
|:--|:--|:--|
| BGM | `_Levels/_Shared/Sounds/BG/BG_Horror.mp3` | `soundBG` trong `L_064.prefab` |
| SFX đặt đồ vào chồng | `_Levels/_Shared/Sounds/Fx/Place_01_Wood.wav` | `PlayAudioClip` trong `Sequence_Tub.prefab` |
| SFX chạm item | `_Levels/_Shared/Sounds/Tool/Tap_Item.wav` | SFX tool dùng chung ⚠️ (level không gắn trực tiếp) |
| SFX thắng | `_Levels/_Shared/Sounds/BG/CompleteLevel.wav` | dùng chung ⚠️ (level gốc không có voice outro) |
| SFX bấm CTA | `_Modules/UI/UI/Sounds/Tap_UI.wav` | tuỳ chọn |
| Voice Intro | `_Levels/Level_064/Dialogue/ENG/Lv64_ENG_Intro.wav` | ✅ (bỏ bản INDO) |

Import: Force To Mono, Vorbis ~70%. BGM loop, giảm volume ~0.5 khi phát voice.

---

## 4. UI: HEADER / FOOTER / CTA (UIBrain) + SUBTITLE

> Package có script điều khiển → **import nguyên package**, dùng prefab + script của nó; Level064Controller chỉ gọi API public của script đó. Sau khi import: liệt kê tên prefab/script/method thật và điền vào cột "Gọi từ controller".

| Khối | Vị trí | Nội dung | Gọi từ controller |
| :-- | :-- | :-- | :-- |
| **Header** | top, safe-area | Logo game + câu hint hiện tại (cột "Hint EN") | `SetHint(text)` ⚠️ tên thật theo package |
| **Subtitle (mới)** | **dưới màn hình, trên Footer** | *"Open the door. Why did you reject my confession?"* — hiện khi phát voice Intro, ẩn khi voice xong (+0.5 s) | `ShowSubtitle(text, duration)` — nếu UIBrain không có thì thêm 1 script nhỏ `SubtitleView.cs` (Text/TMP + nền mờ, **không** dùng `UI.Outline/Shadow`) |
| **Footer** | bottom | Nút CTA "PLAY NOW" luôn hiện (+ progress n/10 nếu package có) | Script package tự gọi `Luna.Unity.Playable.InstallFullGame()` — kiểm lại |
| **EndCard/CTA** | full-screen, sorting 200+ | Logo + nút lớn | `ShowEndCard()` sau Outro; chạm → `InstallFullGame()` |

- Canvas: `Screen Space - Camera`, Scale With Screen Size 1080×1920, Match 0.5.
- Subtitle portrait: neo bottom, cách Footer ~40 px, rộng 90%, cỡ chữ ~44; landscape: rộng 60%, căn giữa.
- Header + Subtitle + Footer không được che `Girl` / chồng đồ / 10 item → kiểm bằng `Tools/Playable/Capture All`.
- Bố cục (vị trí logo, nút, màu nền subtitle) so mắt với `Default Creative_unityads.html` mở trên Chrome (DevTools: 9:16 và 16:9).

---

## 5. KẾ HOẠCH THỰC HIỆN (6 bước)

### Bước 1 — Bóc tách ✅ (mục 1–3) · còn lại
- [ ] Mở `Default Creative_unityads.html` trên Chrome, chụp portrait/landscape làm ảnh tham chiếu → lưu `PlayableCaptures/ref_*.png`.
- [ ] Đọc toạ độ x,y + sorting từ `L_064.prefab` cho BG, 10 item, `Stack/*_stacked`, `TransformList`, `TransformList_GirlPos`, 4 Spine.

### Bước 2 — Di chuyển asset (giữ `.meta`)
- [ ] Import `UIBrain.unitypackage`.
- [ ] Import Spine Runtime **đúng phiên bản** PA_MakeFriend_V12.
- [ ] Copy vào `Assets/_Levels/Level_064/`: `Anims/` (4 Spine), `Textures/` (29 png), `Dialogue/ENG/Lv64_ENG_Intro.wav`.
- [ ] Copy 5 file âm thanh ở mục 3 vào `Assets/_Game/Audio/`.
- [ ] Sprite nền phòng/cửa: lấy theo `guid` mà prefab tham chiếu (không nằm trong `Level_064/Textures`) → tra `.meta` để tìm file.
- [ ] KHÔNG copy `L_064.prefab` / `Sequence_Tub.prefab` (dính VisualFlow, Localize, Hint, LogEvent).

### Bước 3 — Dựng scene `SampleScene.unity`
| Tầng | Order | Object |
| :-- | :-- | :-- |
| Background | 0–10 | Nền phòng, cửa |
| Back Props | 11–20 | `Stack/*_stacked` (gốc 12–18) |
| Characters | 21–30 | Girl_Outro (+ Sprite Mask), Brain 4, Boy, Dog |
| Static Items | 41–50 | 10 item tĩnh |
| Dragging | 100 | Item đang kéo |
| UI | 200+ | TutorialHand, Header, Subtitle, Footer, EndCard |

### Bước 4 — Core scripts (`Assets/_Game/Scripts/`)
- `Core/LunaPlayableAdapter.cs` — gọi `Luna.Unity.LifeCycle.GameStarted/GameEnded`, `Luna.Unity.Playable.InstallFullGame` trực tiếp (không `#if LUNA`). Bỏ qua nếu UIBrain đã có wrapper tương đương.
- `Core/SoundManager.cs` (BGM / SFX / Voice), `Core/TutorialHand.cs` (idle 5 s).
- `Gameplay/DraggableItem.cs`, `Gameplay/DropTargetZone.cs` (zone `"Girl"`, check khoảng cách).
- `UI/SubtitleView.cs` — chỉ khi UIBrain không có subtitle.
- Luna: không `Mathf.Max/Min/Clamp` với `int`; số thực có số 0 đầu; ba ngôi có dấu cách; coroutine lồng dùng `yield return StartCoroutine(...)`; cache `WaitForSeconds`; không `new`/`Instantiate` trong Update.

### Bước 5 — `Scripts/Levels/Level_064/Level064Controller.cs`
```
INTRO      : Girl/Brain/Boy/Dog "Act 1" loop, BGM_Horror loop
             Voice Lv64_ENG_Intro + Subtitle "Open the door. Why did you reject my confession?"
             → TutorialHand: item đầu tiên còn lại → Girl ; Header = hint item đó
FIRST INPUT: GameStarted()
DRAG START : SFX Tap_Item, sorting 100, sprite _drag
DROP ĐÚNG  : SFX Place_01_Wood
             item ẩn (Dog: skin "no") ; stacked[item] bật tại stackSlots[index]
             Girl lerp → girlSlots[index+1] ; index++
             Header = hint của item chưa kéo kế tiếp ; Footer progress index/10
DROP SAI   : item bay về
WIN (10/10): khoá input → Girl "Outro"→"Outro_Loop", Brain "Outro"→"Outro_Loop", Boy "door_new_closed" ⚠️
             SFX CompleteLevel → chờ ~1.5 s → GameEnded() → UIBrain ShowEndCard
CTA        : Footer (mọi lúc) + EndCard → InstallFullGame()
```

### Bước 6 — Responsive & Build
- Camera fit: chuẩn 9:16; màn hẹp hơn tăng ortho size; landscape giữ chiều cao.
- `Tools/Playable/Capture All` → so `portrait.png`, `landscape.png`, `tall.png`, `layout.txt` với ảnh tham chiếu từ HTML.
- Luna Code Analysis sạch; Asset < 5 MB (Spine atlas + BGM mp3 là phần nặng nhất).

---

## 6. CHECKLIST QA

- [ ] UIBrain import đủ, Header/Footer/EndCard chạy bằng script của package
- [ ] Subtitle EN hiện dưới màn hình đúng lúc voice intro, không che gameplay
- [ ] BGM_Horror loop; Place_01_Wood mỗi lần đặt đồ; Tap_Item khi nhấc; CompleteLevel khi thắng
- [ ] 10 món kéo theo thứ tự bất kỳ, chồng đúng `stackSlots`, Girl leo đúng `girlSlots`
- [ ] Dog đổi skin `no` khi bị kéo
- [ ] Tutorial Hand ở bước đầu, ẩn khi chạm, hiện lại sau 5 s idle
- [ ] Thả sai tự quay về
- [ ] 10/10 → Outro → EndCard
- [ ] `GameStarted` / `GameEnded` / `InstallFullGame` đúng chỗ
- [ ] Portrait / Landscape / Tall khớp ảnh tham chiếu HTML
- [ ] Build Luna không lỗi JS, < 5 MB

---

## 7. CÒN CẦN XÁC NHẬN KHI LÀM

1. Tên prefab/script/method thật trong UIBrain (sau khi import).
2. Outro của Boy có chạy `door_new_closed` không (xem level gốc).
3. Số điểm `TransformList_GirlPos` thực tế (10 hay 11).
