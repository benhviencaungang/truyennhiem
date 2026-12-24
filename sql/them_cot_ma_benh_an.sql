-- Thêm cột lưu mã bệnh án HIS (chỉ lưu để tra cứu, không đẩy lên cổng ECDS)
alter table public.form_benh_truyen_nhiem
  add column if not exists ma_benh_an text;

create index if not exists idx_form_btn_ma_benh_an
  on public.form_benh_truyen_nhiem (ma_benh_an);
