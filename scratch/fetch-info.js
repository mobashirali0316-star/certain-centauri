async function test() {
  try {
    const urls = [
      'https://rentdivider.pages.dev/',
      'https://rentdivider.pages.dev/dashboard',
      'https://www.rentdivider.com/',
      'https://www.rentdivider.com/dashboard'
    ];
    for (const url of urls) {
      console.log('--- Fetching:', url);
      const res = await fetch(url);
      console.log('Status:', res.status);
      const text = await res.text();
      
      const hasLoadBtn = text.includes('edit-btn') || text.includes('Load');
      const hasCopyBtn = text.includes('duplicate-btn') || text.includes('Copy');
      const hasRenameBtn = text.includes('rename-btn') || text.includes('Rename');
      const hasDetailsPanel = text.includes('details-panel-') || text.includes('history-panel-');
      
      console.log('Has Load button:', hasLoadBtn);
      console.log('Has Copy button:', hasCopyBtn);
      console.log('Has Rename button:', hasRenameBtn);
      console.log('Has Details panel:', hasDetailsPanel);
    }
  } catch (err) {
    console.error(err);
  }
}

test();
