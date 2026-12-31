begin;
create table if not exists public.recap_counts (
 category text not null,
 item_id integer not null,
 label text not null,
 votes bigint not null default 0 check(votes >= 0),
 primary key(category,item_id)
);
-- Random retry keys contain no names, choices or message contents.
create table if not exists public.recap_receipts (
 request_id uuid primary key
);
alter table public.recap_counts enable row level security;
alter table public.recap_receipts enable row level security;
revoke all on public.recap_counts,public.recap_receipts from public,anon,authenticated;

insert into public.recap_counts(category,item_id,label) values
('total',0,'Recap 2026'),
('event',1,'11.01 · TP.HCM · SINH VIÊN THẾ HỆ MỚI'),
('event',2,'16.01 · TP.HCM · OMO GIEO TRIỆU MẦM XANH PHỦ VẠN CÁNH RỪNG'),
('event',3,'20.01 · TP.HCM · THE RISING ERA'),
('event',4,'30.01 · TP.HCM · COCA COLA TẾT FEST'),
('event',5,'01.02 · TP.HCM · OMO CONCERT - GIỮA TÁN RỪNG XANH'),
('event',6,'03.02 · HÀ NỘI · SẤM BUS'),
('event',7,'06.02 · TP.HCM · GALA NHẠC VIỆT'),
('event',8,'07.02 · TP.HCM · WECHOICE AWARDS'),
('event',9,'09.02 · TP.HCM · BẠCH GIA SUM VẦY WATCH PARTY'),
('event',10,'05.03 · HÀ NỘI · FANSIGN ĐẤU TRƯỜNG SẤM'),
('event',11,'07.03 · HÀ NỘI · HER CONCERT'),
('event',12,'08.03 · HÀ NỘI · ĐẤU TRƯỜNG SẤM'),
('event',13,'21.03 · TP.HCM · HỘI TRẠI THẮP LỬA TRUYỀN THỐNG - ULAW'),
('event',14,'08.04 · TP.HCM · JOLLIBEE THE JOLLY SCHOOL-YAH'),
('event',15,'09.04 · HÀ NỘI · JOLLIBEE THE JOLLY SCHOOL-YAH'),
('event',16,'09.04 · HÀ NỘI · TIÊM CHỦNG LONG CHÂU'),
('event',17,'10.04 · TP.HCM · LIVESTREAM SENKA'),
('event',18,'18.04 · TP.HCM · RUE MICHE ANNUAL RUNWAY'),
('event',19,'08.05 · TP.HCM · VIETNAM GAME AWARDS 2026'),
('event',20,'30.05 · NINH BÌNH · FORESTIVAL NINH BÌNH'),
('event',21,'04.06 · TP.HCM · SHOPEEVIP BIRTHDAY CHECK-IN'),
('event',22,'05.06 · TP.HCM · SHOPEE SAO LIVE ĐỈNH CHÓP'),
('event',23,'06.06 · TP.HCM · OCB OSUNFEST'),
('event',24,'18.06 · TP.HCM · AFIFW'),
('event',25,'23.06 · TP.HCM · BEX’S DAY'),
('event',26,'27.06 · TP.HCM · CHƯƠNG TRÌNH ĐI BỘ ĐỒNG HÀNH QUỸ “VÌ NGƯỜI NGHÈO”'),
('event',27,'06.07 · TP.HCM · ĐẢO HOA HẬU FAN MEETING COOKING SHOW'),
('event',28,'17.07 · TP.HCM · FM 127.01MHZ'),
('event',29,'19.07 · ĐÀ NẴNG · APL 2026 - GRAND FINAL'),
('event',30,'23.07 · TP.HCM · SỰ KIỆN RA MẮT CHUYẾN ĐI CÓ BẠN'),
('event',31,'24.07 · TP.HCM · LỄ KHAI TRƯƠNG TRỤ SỞ CHÍNH TCSC'),
('event',32,'25.07 · HẢI PHÒNG · V-SHOW QUANG PHỔ'),
('event',33,'03.08 · MALAYSIA · LAUNCHPAD MEDIA EVENT'),
('event',34,'16.08 · TP.HCM · A CUP WITH UPRIZE'),
('event',35,'26.08 · TP.HCM · SỰ KIỆN RA MẮT XIAOMI NOTE 17 SERIES TẠI VIỆT NAM'),
('event',36,'07.09 · TP.HCM · KOL SUMMIT 2026'),
('event',37,'10.09 · TP.HCM · SOOBIN LIVE CONCERT MOVIE PREMIER'),
('event',38,'12.09 · TP.HCM · Y-PICKLEBALL'),
('event',39,'16.09 · TP.HCM · TIÊM CHỦNG LONG CHÂU'),
('event',40,'17.09 · TP.HCM · JOLLIBEE THE JOLLY SCHOOL-YAH'),
('event',41,'02.10 · HÀ NỘI · NHẠC HỘI AWAKEN TLU'),
('event',42,'03.10 · HÀ NỘI · THE NEW ERA CONCERT'),
('event',43,'04.10 · HÀ NỘI · LỄ BẾ MẠC LỄ HỘI VĂN HÓA THẾ GIỚI'),
('event',44,'07.10 · TP.HCM · MANGO+ LOVE TRAIN PRE-LAUNCH EVENT'),
('event',45,'10.10 · TP.HCM · SAO CONCERT'),
('event',46,'20.10 · TP.HCM · DOVE COFFEE DATE'),
('event',47,'24.10 · TP.HCM · SIUKAY HALLOWEEN FESTIVAL'),
('event',48,'04.11 · TP.HCM · SHOPEE LED CHECK-IN'),
('event',49,'18.11 · USA · ASTRA BEAN MEET & GREET'),
('event',50,'21.11 · USA · V-BEYOND CONCERT'),
('event',51,'12.12 · HÀ NỘI · HIỆN DIỆN CONCERT'),
('event',52,'18.12 · TP.HCM · VẠN XUÂN AWARDS'),
('event',53,'19.12 · TP.HCM · S-FIN FEST 2026'),
('event',54,'22.12 · BÌNH DƯƠNG · DOVE EVENT'),
('event',55,'26.12 · HẢI PHÒNG · SHOPEEFOOD MEGA FEST'),
('event',56,'27.12 · THAILAND · GRAND FINAL AIC 2026'),
('event',57,'31.12 · HÀ NỘI · HANOI COUNTDOWN 2027'),
('stage',4,'30.01 - TP.HCM · COCA COLA TẾT FEST'),
('stage',5,'01.02 - TP.HCM · OMO CONCERT - GIỮA TÁN RỪNG XANH'),
('stage',7,'06.02 - TP.HCM · GALA NHẠC VIỆT'),
('stage',11,'07.03 - HÀ NỘI · HER CONCERT'),
('stage',12,'08.03 - HÀ NỘI · ĐẤU TRƯỜNG SẤM'),
('stage',13,'21.03 - TP.HCM · HỘI TRẠI THẮP LỬA TRUYỀN THỐNG - ULAW'),
('stage',14,'08.04 - TP.HCM · JOLLIBEE THE JOLLY SCHOOL-YAH'),
('stage',15,'09.04 - HÀ NỘI · JOLLIBEE THE JOLLY SCHOOL-YAH'),
('stage',19,'08.05 - TP.HCM · VIETNAM GAME AWARDS 2026'),
('stage',20,'30.05 - NINH BÌNH · FORESTIVAL NINH BÌNH'),
('stage',22,'05.06 - TP.HCM · SHOPEE SAO LIVE ĐỈNH CHÓP'),
('stage',23,'06.06 - TP.HCM · OCB OSUNFEST'),
('stage',24,'18.06 - TP.HCM · AFIFW'),
('stage',28,'17.07 - TP.HCM · FM 127.01MHZ'),
('stage',29,'19.07 - ĐÀ NẴNG · APL 2026 - GRAND FINAL'),
('stage',32,'25.07 - HẢI PHÒNG · V-SHOW QUANG PHỔ'),
('stage',33,'03.08 - MALAYSIA · LAUNCHPAD MEDIA EVENT'),
('stage',40,'17.09 - TP.HCM · JOLLIBEE THE JOLLY SCHOOL-YAH'),
('stage',41,'02.10 - HÀ NỘI · NHẠC HỘI AWAKEN TLU'),
('stage',42,'03.10 - HÀ NỘI · THE NEW ERA CONCERT'),
('stage',43,'04.10 - HÀ NỘI · LỄ BẾ MẠC LỄ HỘI VĂN HÓA THẾ GIỚI'),
('stage',45,'10.10 - TP.HCM · SAO CONCERT'),
('stage',47,'24.10 - TP.HCM · SIUKAY HALLOWEEN FESTIVAL'),
('stage',50,'21.11 - USA · V-BEYOND CONCERT'),
('stage',51,'12.12 - HÀ NỘI · HIỆN DIỆN CONCERT'),
('stage',52,'18.12 - TP.HCM · VẠN XUÂN AWARDS'),
('stage',53,'19.12 - TP.HCM · S-FIN FEST 2026'),
('stage',55,'26.12 - HẢI PHÒNG · SHOPEEFOOD MEGA FEST'),
('stage',56,'27.12 - THAILAND · GRAND FINAL AIC 2026'),
('stage',57,'31.12 - HÀ NỘI · HANOI COUNTDOWN 2027'),
('look',1,'First Look'),
('look',2,'Bạch Gia Thần'),
('look',3,'Gala Nhạc Việt'),
('look',4,'Đấu Trường Sấm'),
('look',5,'OMO Thế Hệ Giặt Dễ'),
('look',6,'Jollibee Hà Nội'),
('look',7,'FORESTIVAL Ninh Bình'),
('look',8,'OCB Osunfest'),
('look',9,'APL 2026'),
('look',10,'CHANEL x Tạp chí Đẹp'),
('look',11,'V-Show Quang Phổ'),
('look',12,'KOL SUMMIT'),
('look',13,'The New Era'),
('look',14,'Sao Concert'),
('look',15,'Running Man'),
('look',16,'MEMA Collection'),
('look',17,'So What EP'),
('look',18,'Hiện Diện Concert'),
('look',19,'S-FIN'),
('look',20,'ShopeeFood Mega Fest')
on conflict(category,item_id) do update set label=excluded.label;

create or replace function public.submit_bex_recap(
 p_request_id uuid, p_events integer[], p_stage integer, p_look integer,
 p_name text default null, p_message text default null
) returns void language plpgsql security definer set search_path='' as $$
declare
 changed integer;
begin
 if p_request_id is null or p_events is null or cardinality(p_events)>57
    or cardinality(p_events)<>(select count(distinct e) from unnest(p_events) as e)
    or coalesce(array_ndims(p_events),1)>1 then
   raise exception 'Invalid recap';
 end if;
 insert into public.recap_receipts values(p_request_id) on conflict do nothing;
 if not found then return; end if;
 update public.recap_counts set votes=votes+1 where category='total' and item_id=0;
 update public.recap_counts set votes=votes+1
 where (category='event' and item_id=any(p_events))
    or (category='stage' and item_id=p_stage)
    or (category='look' and item_id=p_look);
 get diagnostics changed=row_count;
 if changed<>cardinality(p_events)+2 then raise exception 'Invalid choice'; end if;
 if nullif(btrim(p_message),'') is not null then
   if nullif(btrim(p_name),'') is null or char_length(p_name)>28 or char_length(p_message)>500 then
     raise exception 'Invalid letter';
   end if;
   -- Keep the existing wishes schema, privileges and rows intact.
   begin
     insert into public.wishes(id,name,message,created_at)
     values(gen_random_uuid(),btrim(p_name),btrim(p_message),now());
   exception when not_null_violation then
     -- If layout defaults are missing, use the existing coordinate ranges.
     insert into public.wishes(id,name,message,x,y,size,created_at)
     select gen_random_uuid(),btrim(p_name),btrim(p_message),
            coalesce(min(x)+random()*(max(x)-min(x)),0.5),
            coalesce(min(y)+random()*(max(y)-min(y)),0.5),
            coalesce(avg(size),1),now()
     from public.wishes;
   end;
 end if;
end;
$$;
revoke all on function public.submit_bex_recap(uuid,integer[],integer,integer,text,text) from public,anon,authenticated;
grant execute on function public.submit_bex_recap(uuid,integer[],integer,integer,text,text) to anon,authenticated;
notify pgrst,'reload schema';
commit;
