
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.nativeBackup = async function (json) {
  const file = await Filesystem.writeFile({
    path: 'ascension-progress.json',
    data: json,
    directory: Directory.Cache,
    encoding: 'utf8'
  });

  await Share.share({
    title: 'ASCENSION Progress Backup',
    url: file.uri,
    dialogTitle: 'Save ASCENSION Backup'
  });
};
