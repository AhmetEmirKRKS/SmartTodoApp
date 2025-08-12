# SmartTodoApp

SmartTodoApp, kullanıcıların görevlerini yönetebileceği, yapay zeka destekli önceliklendirme özelliğine sahip bir görev yönetim uygulamasıdır. React ile geliştirilmiş frontend, .NET Core ile geliştirilmiş backend ve Python tabanlı bir AI servisi içerir.

## Özellikler
- Görev oluşturma, güncelleme, silme ve tamamlandı olarak işaretleme
- Alt görev (subtask) desteği
- AI destekli görev önceliklendirme (yüksek/orta/düşük)
- Kullanıcı girişi ve yetkilendirme
- Görev arama ve filtreleme

## Teknolojiler
- **Frontend**: React, lucide-react
- **Backend**: .NET Core, Entity Framework Core, SQL Server
- **AI Servisi**: Python, Flask
- **Veritabanı**: SQL Server

## Kullanım
- **Giriş Yap**: Kayıt olun veya mevcut bir kullanıcıyla giriş yapın
- **Görev Ekle**: "Yeni Görev Ekle" butonuna tıklayın, başlık, açıklama ve son tarih girin. AI, görevi otomatik olarak önceliklendirir
- **Alt Görevler**: Bir görevi seçin ve alt görev ekleyin
- **Filtreleme**: Görevleri tamamlanma durumuna veya başlığa göre filtreleyin
- **Yapay Zeka**: Eklediğiniz görevin tarihlerine göre ve yazıda okunan verilere göre önceliklendirme otomatik olarak yapılacaktır