function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5W0QgCwz2ru":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = document.getElementByld('bgSong');
audio.src="musik .mp3";
audio.load();
audio.play();
audio.volume = 0.4;
}

