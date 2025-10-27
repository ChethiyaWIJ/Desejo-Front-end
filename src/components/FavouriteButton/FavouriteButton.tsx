import style from './favouriteButton.module.scss';
import FormControlLabel from "@mui/material/FormControlLabel";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import Checkbox from "@mui/material/Checkbox";

function App() {
   return (
      <div className={style.heartButton}>
         <FormControlLabel
            control={
               <Checkbox
                  icon={<FavoriteBorderIcon style={{ color: '#004C45' }} />}
                  checkedIcon={<FavoriteIcon style={{ color: '#004C45' }} />}
               />
            }
            label={undefined}
         />
      </div>
   );
}

export default App;
