export const handleRemoveElementFromList = (search: string, finder: number, list: any[], setList: any) => {
    let listWithoutItem = [];
    if(search == 'index') listWithoutItem = list.filter((_,i) => i !== finder);
    else if(search == 'id') listWithoutItem = list.filter((item) => item.id !== finder);
    setList(listWithoutItem);
}
