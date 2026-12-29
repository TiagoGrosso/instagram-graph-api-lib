import { MediaData } from './data/MediaData';
import { AbstractGetManyPublicMediaResponse } from './AbstractGetManyPublicMediaResponse';

export class AbstractGetManyMediaResponse extends AbstractGetManyPublicMediaResponse<MediaData> {
    /**
     * Gets an array with the ig_id of the all the media objects.
     * If a media object does not have the 'like_count' field, 'undefined' is returned for that object.
     *
     * @returns an array with the ig_id of the all the media objects.
     */
    public getIgIds(): (string | undefined)[] {
        return this.data.map((elem) => elem.ig_id);
    }

    /**
     * Gets a map from the id of the media objects to their ig_id.
     * If a media object does not have the 'like_count' field, 'undefined' is returned for that object.
     *
     * @returns a map from the ig of the media objects to their 'ig_id'.
     */
    public getIgIdsMap(): Map<string, string | undefined> {
        return new Map(
            this.data.map((elem) => {
                return [elem.id, elem.ig_id];
            })
        );
    }

    /**
     * Gets an array with the 'is_comment_enabled' of the all the media objects.
     * If a media object does not have the 'is_comment_enabled' field, 'undefined' is returned for that object.
     *
     * @returns an array with the 'is_comment_enabled' of the all the media objects.
     */
    public getCommentsEnabled(): (boolean | undefined)[] {
        return this.data.map((elem) => elem.is_comment_enabled);
    }

    /**
     * Gets a map from the id of the media objects to whether they have comments enabled.
     * If a media object does have not a the 'is_comment_enabled' field, 'undefined' is returned for that object.
     *
     * @returns a map from the id of the media objects to whether they have comments enabled.
     */
    public getCommentsEnabledMap(): Map<string, boolean | undefined> {
        return new Map(
            this.data.map((elem) => {
                return [elem.id, elem.is_comment_enabled];
            })
        );
    }

    /**
     * Gets an array with the shortcodes of the all the media objects.
     * If a media object does not have the 'shortcode' field, 'undefined' is returned for that object.
     *
     * @returns an array with the shortcodes of the all the media objects.
     */
    public getShortcodes(): (string | undefined)[] {
        return this.data.map((elem) => elem.shortcode);
    }

    /**
     * Gets a map from the id of the media objects to their shortcode.
     * If a media object does have not a the 'shortcode' field, 'undefined' is returned for that object.
     *
     * @returns a map from the id of the media objects to their 'shortcode'.
     */
    public getShortcodesMap(): Map<string, string | undefined> {
        return new Map(
            this.data.map((elem) => {
                return [elem.id, elem.shortcode];
            })
        );
    }
}
