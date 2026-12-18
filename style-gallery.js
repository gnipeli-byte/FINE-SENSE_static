// Shared style details and dialog behavior for the home page and Styles archive.
const styleDetails = {
  airy: {
    description: '丸みのあるボブに、顔まわりと表面のレイヤーで軽さをプラス。毛先のラフな動きが、シンプルな服にもさりげないニュアンスを添えます。',
    length: 'ショートボブ', color: 'チェスナットブラウン', stylist: '青山 透 / Toru Aoyama',
    tips: '根元をふんわり乾かし、毛先に少量のバームを。指先で束をほぐすと、やわらかな動きが出ます。'
  },
  rounded: {
    description: 'あごのラインに沿う丸みと、透ける前髪を合わせたショートボブ。顔まわりをすっきり整えながら、自然なやわらかさが残るシルエットです。',
    length: 'ショートボブ', color: 'ナチュラルブラウン', stylist: '青山 透 / Toru Aoyama',
    tips: '毛先を軽く内側へ収めるように乾かし、少量のオイルでツヤを。前髪には手に残った分だけをなじませます。'
  },
  sheer: {
    description: '切りっぱなしのラインを残しながら、毛先には軽さを。シースルーバングと自然な外ハネで、気負わず楽しめるボブに仕上げています。',
    length: 'ボブ', color: 'ダークブラウン', stylist: '佐伯 紬 / Tsumugi Saeki',
    tips: '毛先をストレートアイロンで軽く外へ。オイルを中間から毛先に薄くなじませ、前髪は束をつくりすぎず自然に。'
  },
  inner: {
    description: '顔まわりのレイヤーと、耳元からのぞくアッシュベージュのインナーカラー。動くたびに色の重なりが見える、さりげなく個性のあるボブです。',
    length: 'ミディアムボブ', color: 'ダークブラウン × アッシュベージュ', stylist: '佐伯 紬 / Tsumugi Saeki',
    tips: '毛先を軽く外へ流し、顔まわりは指で整える程度に。耳にかけるとインナーカラーが見えて、印象を変えられます。'
  },
  mens: {
    description: '丸みのあるマッシュに、ゆるいニュアンスパーマを。トップと顔まわりに自然な動きをつくり、メガネやラフな服にもなじむシルエットに仕上げています。',
    length: 'メンズショート', color: 'ナチュラルブラック', stylist: '青山 透 / Toru Aoyama',
    tips: '少し湿り気を残して乾かし、やわらかいワックスを髪全体に薄くなじませます。毛束を握るように動きを整え、前髪は重くつけすぎずに。'
  },
  long: {
    description: '眉上でまっすぐ切り揃えた前髪と、厚みを残したロングヘア。耳前から入れたレイヤーが軽い動きをつくり、素材感のある服やアクセサリーにも自然になじみます。',
    length: 'ロング', color: 'チェスナットブラウン', stylist: '佐伯 紬 / Tsumugi Saeki',
    tips: '根元から乾かし、顔まわりのレイヤーはブラシで軽く流します。毛先に少量のオイルをなじませ、前髪は横に流さず自然に下ろして整えます。'
  },
  flowing: {
    description: '重さを残した長めの前髪から、頬に沿って流れるレイヤーへ。毛先の大きな曲線が、デザインのある服やメガネにもなじむ、しなやかなミディアムスタイルです。',
    length: 'ミディアムロング', color: 'モカブラウン', stylist: '青山 透 / Toru Aoyama',
    tips: '顔まわりを大きめのブラシで外へ流し、毛先はゆるく内巻きに。前髪の厚みを崩しすぎず、オイルを薄くなじませてツヤを整えます。'
  },
  green: {
    description: 'くすみのあるペールグリーンを、すっきりしたロブに。厚みのあるラインと軽い外ハネで、カラーの個性を楽しみながら、モードな服にも合うシルエットに仕上げています。',
    length: 'ロブ', color: 'ペールグリーン（ブリーチ使用）', stylist: '佐伯 紬 / Tsumugi Saeki',
    tips: 'ストレートアイロンで表面を整え、毛先だけ軽く外へ。仕上げのオイルは少量に。ブリーチの回数や色味は髪の状態を見てご相談します。'
  },
  waves: {
    description: '中間から毛先にかけて、力の抜けたゆるいウェーブを。ダークカラーの落ち着きとラフな動きが、古着のTシャツなど気取らない装いにもなじむロングヘアです。',
    length: 'ロング', color: 'ダークブラウン', stylist: '青山 透 / Toru Aoyama',
    tips: '毛先を軽く湿らせ、ムースやバームをもみ込みます。カールを引っ張りすぎず乾かし、最後に指でほぐして自然な束感に。'
  },
  silky: {
    description: '毛先にほどよい厚みを残した、なめらかなストレートロング。自然なブラウンの色味と、丸くつながる毛先のラインで、髪そのものの質感が引き立つスタイルです。',
    length: 'ロング', color: 'チェスナットブラウン', stylist: '佐伯 紬 / Tsumugi Saeki',
    tips: '根元から毛先へ風を向け、ブラシでやさしく整えます。仕上げは毛先中心にオイルを少量。髪のくせや状態に合わせてケア方法をご提案します。'
  },
  casual: {
    description: '長さと厚みを残しながら、毛先と顔まわりに低めのレイヤーを。Tシャツとスウェットのようなラフな服にも、自然な毛流れでさりげない表情を添えます。',
    length: 'ロング', color: 'ナチュラルブラック', stylist: '佐伯 紬 / Tsumugi Saeki',
    tips: '顔まわりを後ろに流すように乾かし、毛先だけゆるく内へ。軽いオイルを薄くなじませ、作り込みすぎないまとまりに整えます。'
  },
  wolf: {
    description: '丸みのあるトップと、あごに沿う顔まわり、長く残した襟足のコントラスト。黒髪の質感を生かした、中性的でエッジのあるロングウルフです。',
    length: 'ロングウルフ', color: 'ナチュラルブラック', stylist: '青山 透 / Toru Aoyama',
    tips: 'トップは丸みを出し、襟足は下へ流して乾かします。顔まわりの束を少量のバームで整え、長い毛先には軽く外ハネをつけるとシルエットが際立ちます。'
  },
  ribbon: {
    description: '明るいベージュのボブを、黒いリボンでハーフアップに。短い前髪と耳まわりの後れ毛を残して、横からも後ろからも表情のあるアレンジに仕上げています。',
    length: 'ボブ / ハーフアップ', color: 'アッシュベージュ', stylist: '佐伯 紬 / Tsumugi Saeki',
    tips: '表面の髪をゆるくまとめ、結び目にリボンを添えます。耳まわりに少し後れ毛を残し、毛先に少量のバームをなじませて自然な束感に。'
  },
  ash: {
    description: '丸みのあるマッシュショートに、赤みを抑えたアッシュグレーを。襟足をすっきり収め、顔まわりにはほどよい厚みを残した、横顔のラインが引き立つスタイルです。',
    length: 'マッシュショート', color: 'アッシュグレー', stylist: '青山 透 / Toru Aoyama',
    tips: '根元を起こすように乾かし、表面は丸みに沿って整えます。軽いバームを毛先に薄くなじませ、指でほぐしてやわらかな毛流れを。カラーは髪の状態に合わせてご相談します。'
  },
  tousled: {
    description: 'あごのラインで揺れるボブに、ラフなカールを重ねて。透ける前髪とほどよい束感で、落ち着いた装いにも自然な動きが生まれるパーマスタイルです。',
    length: 'ボブ', color: 'ウォームブラウン', stylist: '佐伯 紬 / Tsumugi Saeki',
    tips: '毛先を軽く湿らせてからムースをもみ込み、カールを崩さずに乾かします。仕上げに少量のバームをなじませ、顔まわりの束を指で整えます。'
  }
};

const styleDialog = document.querySelector('#style-dialog');
const detailImage = document.querySelector('#style-detail-image');
document.querySelectorAll('.style-open').forEach(button => {
  button.addEventListener('click', () => {
    const detail = styleDetails[button.dataset.style];
    const figure = button.closest('figure');
    const thumbnail = button.querySelector('img');
    const webpSource = button.querySelector('source[type="image/webp"]');
    detailImage.src = webpSource ? webpSource.getAttribute('srcset') : thumbnail.getAttribute('src');
    detailImage.alt = thumbnail.alt;
    detailImage.width = thumbnail.width;
    detailImage.height = thumbnail.height;
    document.querySelector('#style-detail-title').textContent = figure.querySelector('h3').textContent;
    for (const field of ['description', 'length', 'color', 'stylist', 'tips']) {
      document.querySelector(`#style-detail-${field}`).textContent = detail[field];
    }
    styleDialog.showModal();
    styleDialog.scrollTop = 0;
  });
});

styleDialog.querySelector('.style-modal-close').addEventListener('click', () => styleDialog.close());
styleDialog.addEventListener('click', event => {
  if (event.target !== styleDialog) return;
  const rect = styleDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) styleDialog.close();
});
